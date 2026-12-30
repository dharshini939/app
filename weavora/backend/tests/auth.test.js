import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { listArtsAndCrafts } from '../src/controllers/arts.controller.js';
import {
  getCurrentUser,
  getSessions,
  login,
  logout,
  logoutAll,
  register,
} from '../src/controllers/auth.controller.js';
import { getDashboard } from '../src/controllers/dashboard.controller.js';
import { listFestivals } from '../src/controllers/festivals.controller.js';
import { listTraditionalFoods } from '../src/controllers/foods.controller.js';
import { listHeritageEntries } from '../src/controllers/heritage.controller.js';
import { listHistoricalPlaces } from '../src/controllers/places.controller.js';
import { getProfile, updateProfile } from '../src/controllers/profile.controller.js';
import { listVillageTraditions } from '../src/controllers/village.controller.js';
import { optionalAuth, requireAuth } from '../src/middleware/auth.middleware.js';
import { UserModel } from '../src/models/user.model.js';
import {
  resetSecurityState,
  signToken,
  verifyToken,
} from '../src/utils/auth.security.js';

function createMockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

function registerSampleUser() {
  const req = {
    body: {
      fullName: 'Ananya Krishnan',
      username: 'ananya_crafts',
      email: 'ananya@weavora.local',
      phone: '+91 98765 43210',
      region: 'Kanchipuram',
      interest: 'Handloom & Crafts',
      password: 'Weavora@2026',
      confirmPassword: 'Weavora@2026',
    },
  };
  const res = createMockRes();
  register(req, res);
  return res;
}

describe('Weavora Auth (Registration, Login, JWT & Lockout)', () => {
  beforeEach(() => {
    UserModel.clear();
    resetSecurityState();
  });

  it('registers a user with validated fields and returns a signed JWT', () => {
    const res = registerSampleUser();
    assert.equal(res.statusCode, 201);
    assert.equal(res.body.user.email, 'ananya@weavora.local');
    assert.equal(res.body.user.username, 'ananya_crafts');
    assert.equal('passwordHash' in res.body.user, false);

    const claims = verifyToken(res.body.token);
    assert.equal(claims.sub, res.body.user.id);
    assert.equal(claims.email, 'ananya@weavora.local');
  });

  it('rejects duplicate email or username during registration', () => {
    registerSampleUser();

    const dupEmailRes = createMockRes();
    register(
      {
        body: {
          fullName: 'Other User',
          username: 'other_user',
          email: 'ananya@weavora.local',
          password: 'Password123',
          confirmPassword: 'Password123',
        },
      },
      dupEmailRes
    );
    assert.equal(dupEmailRes.statusCode, 409);

    const dupUserRes = createMockRes();
    register(
      {
        body: {
          fullName: 'Other User',
          username: 'ananya_crafts',
          email: 'other@weavora.local',
          password: 'Password123',
          confirmPassword: 'Password123',
        },
      },
      dupUserRes
    );
    assert.equal(dupUserRes.statusCode, 409);
  });

  it('logs in using either email or username and rejects invalid passwords', () => {
    registerSampleUser();

    const emailLoginRes = createMockRes();
    login(
      { body: { identifier: 'ananya@weavora.local', password: 'Weavora@2026' } },
      emailLoginRes
    );
    assert.equal(emailLoginRes.statusCode, 200);
    assert.ok(emailLoginRes.body.token);
    assert.ok(emailLoginRes.body.user.lastLoginAt);

    const usernameLoginRes = createMockRes();
    login(
      { body: { identifier: 'ananya_crafts', password: 'Weavora@2026', rememberMe: true } },
      usernameLoginRes
    );
    assert.equal(usernameLoginRes.statusCode, 200);
    assert.equal(usernameLoginRes.body.expiresInSeconds, 60 * 60 * 24 * 30);

    const badPwRes = createMockRes();
    login(
      { body: { identifier: 'ananya@weavora.local', password: 'WrongPassword1' } },
      badPwRes
    );
    assert.equal(badPwRes.statusCode, 401);
    assert.equal(badPwRes.body.remainingAttempts, 4);
  });

  it('locks login temporarily after 5 failed attempts', () => {
    registerSampleUser();

    for (let i = 1; i <= 4; i += 1) {
      const res = createMockRes();
      login({ body: { identifier: 'ananya@weavora.local', password: 'WrongPassword1' } }, res);
      assert.equal(res.statusCode, 401);
    }

    const fifthRes = createMockRes();
    login({ body: { identifier: 'ananya@weavora.local', password: 'WrongPassword1' } }, fifthRes);
    assert.equal(fifthRes.statusCode, 429);

    const blockedEvenIfRightRes = createMockRes();
    login({ body: { identifier: 'ananya@weavora.local', password: 'Weavora@2026' } }, blockedEvenIfRightRes);
    assert.equal(blockedEvenIfRightRes.statusCode, 429);
  });

  it('protects /me with requireAuth and invalidates tokens on logout', () => {
    registerSampleUser();

    const loginRes = createMockRes();
    login({ body: { identifier: 'ananya@weavora.local', password: 'Weavora@2026' } }, loginRes);
    const token = loginRes.body.token;

    const unauthRes = createMockRes();
    let nextCalled = false;
    requireAuth({ headers: {} }, unauthRes, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, false);
    assert.equal(unauthRes.statusCode, 401);

    const authReq = { headers: { authorization: `Bearer ${token}` } };
    const authRes = createMockRes();
    requireAuth(authReq, authRes, () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);

    const meRes = createMockRes();
    getCurrentUser(authReq, meRes);
    assert.equal(meRes.statusCode, 200);
    assert.equal(meRes.body.user.email, 'ananya@weavora.local');

    const logoutRes = createMockRes();
    logout(authReq, logoutRes);
    assert.equal(logoutRes.statusCode, 200);

    const afterLogoutRes = createMockRes();
    let afterLogoutNext = false;
    requireAuth({ headers: { authorization: `Bearer ${token}` } }, afterLogoutRes, () => {
      afterLogoutNext = true;
    });
    assert.equal(afterLogoutNext, false);
    assert.equal(afterLogoutRes.statusCode, 401);
  });

  it('rejects expired JWT tokens', () => {
    const expired = signToken({ sub: 1 }, { expiresInSeconds: -10 });
    assert.throws(() => verifyToken(expired.token), /expired/i);
  });

  it('tracks active sessions and ends single or all sessions cleanly', () => {
    const regRes = registerSampleUser();
    const sessionOneToken = regRes.body.token;
    const sessionOneId = regRes.body.sessionId;

    const loginRes = createMockRes();
    login(
      {
        headers: { 'user-agent': 'Weavora Mobile App' },
        body: { identifier: 'ananya@weavora.local', password: 'Weavora@2026' },
      },
      loginRes
    );
    const sessionTwoToken = loginRes.body.token;
    const sessionTwoId = loginRes.body.sessionId;

    const reqSessionTwo = { headers: { authorization: `Bearer ${sessionTwoToken}` } };
    requireAuth(reqSessionTwo, createMockRes(), () => {});

    const sessionsRes = createMockRes();
    getSessions(reqSessionTwo, sessionsRes);
    assert.equal(sessionsRes.statusCode, 200);
    assert.equal(sessionsRes.body.sessions.length, 2);

    const endOtherRes = createMockRes();
    logout({ ...reqSessionTwo, body: { sessionId: sessionOneId } }, endOtherRes);
    assert.equal(endOtherRes.statusCode, 200);
    assert.equal(endOtherRes.body.endedCurrentSession, false);

    const revokedOneRes = createMockRes();
    requireAuth({ headers: { authorization: `Bearer ${sessionOneToken}` } }, revokedOneRes, () => {});
    assert.equal(revokedOneRes.statusCode, 401);

    const reqStillActive = { headers: { authorization: `Bearer ${sessionTwoToken}` } };
    let stillValid = false;
    requireAuth(reqStillActive, createMockRes(), () => {
      stillValid = true;
    });
    assert.equal(stillValid, true);

    const logoutAllRes = createMockRes();
    logoutAll(reqStillActive, logoutAllRes);
    assert.equal(logoutAllRes.statusCode, 200);
    assert.equal(logoutAllRes.body.revokedCount, 1);

    const afterAllRes = createMockRes();
    requireAuth({ headers: { authorization: `Bearer ${sessionTwoToken}` } }, afterAllRes, () => {});
    assert.equal(afterAllRes.statusCode, 401);
    assert.ok(sessionTwoId);
  });

  it('views and updates authenticated user profile details with validation', () => {
    const regOne = registerSampleUser();
    const tokenOne = regOne.body.token;

    const regTwo = createMockRes();
    register(
      {
        body: {
          fullName: 'Vikram Rao',
          username: 'vikram_heritage',
          email: 'vikram@weavora.local',
          region: 'Mysuru',
          password: 'Password@123',
          confirmPassword: 'Password@123',
        },
      },
      regTwo
    );
    assert.equal(regTwo.statusCode, 201);

    const authReq = { headers: { authorization: `Bearer ${tokenOne}` } };
    requireAuth(authReq, createMockRes(), () => {});

    const viewRes = createMockRes();
    getProfile(authReq, viewRes);
    assert.equal(viewRes.statusCode, 200);
    assert.equal(viewRes.body.user.fullName, 'Ananya Krishnan');

    const dupUsernameRes = createMockRes();
    updateProfile(
      { ...authReq, body: { username: 'vikram_heritage' } },
      dupUsernameRes
    );
    assert.equal(dupUsernameRes.statusCode, 409);

    const invalidNameRes = createMockRes();
    updateProfile({ ...authReq, body: { fullName: 'A' } }, invalidNameRes);
    assert.equal(invalidNameRes.statusCode, 400);

    const updateRes = createMockRes();
    updateProfile(
      {
        ...authReq,
        body: {
          fullName: 'Ananya K. Weaver',
          username: 'ananya_loom',
          phone: '+91 90000 12345',
          region: 'Madurai, Tamil Nadu',
          interest: 'Festivals & Folk Arts',
          bio: 'Documenting handloom weaving lineages and temple arts.',
        },
      },
      updateRes
    );
    assert.equal(updateRes.statusCode, 200);
    assert.equal(updateRes.body.user.fullName, 'Ananya K. Weaver');
    assert.equal(updateRes.body.user.username, 'ananya_loom');
    assert.equal(updateRes.body.user.region, 'Madurai, Tamil Nadu');
    assert.match(updateRes.body.user.bio, /handloom weaving/i);
  });

  it('serves dashboard content, categories, quick actions, and optional user context', () => {
    const guestReq = { headers: {} };
    optionalAuth(guestReq, createMockRes(), () => {});
    const guestDashRes = createMockRes();
    getDashboard(guestReq, guestDashRes);
    assert.equal(guestDashRes.statusCode, 200);
    assert.equal(guestDashRes.body.user, null);
    assert.equal(guestDashRes.body.categories.length, 5);
    assert.ok(guestDashRes.body.featuredContent.length >= 6);
    assert.ok(guestDashRes.body.culturalImportance.length >= 4);
    assert.equal(guestDashRes.body.stats.activeSessions, 0);

    const regRes = registerSampleUser();
    const authReq = { headers: { authorization: `Bearer ${regRes.body.token}` } };
    optionalAuth(authReq, createMockRes(), () => {});
    const authDashRes = createMockRes();
    getDashboard(authReq, authDashRes);
    assert.equal(authDashRes.statusCode, 200);
    assert.equal(authDashRes.body.user.email, 'ananya@weavora.local');
    assert.equal(authDashRes.body.stats.activeSessions, 1);
    assert.ok(authDashRes.body.quickActions.some((a) => a.id === 'explore'));
  });

  it('serves Indian culture, heritage, traditions, and cultural importance filters', () => {
    const allRes = createMockRes();
    listHeritageEntries({ query: {} }, allRes);
    assert.equal(allRes.statusCode, 200);
    assert.ok(allRes.body.entries.length >= 6);
    assert.ok(allRes.body.culturalImportance.length >= 4);

    const traditionsRes = createMockRes();
    listHeritageEntries({ query: { category: 'Traditions' } }, traditionsRes);
    assert.equal(traditionsRes.statusCode, 200);
    assert.ok(traditionsRes.body.entries.every((e) => e.category === 'Traditions'));
  });

  it('serves village traditions across lifestyle, occupations, and cultural practices', () => {
    const allRes = createMockRes();
    listVillageTraditions({ query: {} }, allRes);
    assert.equal(allRes.statusCode, 200);
    assert.equal(allRes.body.pillars.length, 5);
    assert.ok(allRes.body.entries.length >= 6);

    const occRes = createMockRes();
    listVillageTraditions({ query: { pillar: 'Traditional Occupations' } }, occRes);
    assert.equal(occRes.statusCode, 200);
    assert.ok(occRes.body.entries.length >= 2);
    assert.ok(occRes.body.entries.every((e) => e.pillar === 'Traditional Occupations'));

    const searchRes = createMockRes();
    listVillageTraditions({ query: { q: 'Kudimaramathu' } }, searchRes);
    assert.equal(searchRes.statusCode, 200);
    assert.equal(searchRes.body.entries.length, 1);
    assert.equal(searchRes.body.entries[0].pillar, 'Cultural Practices');
  });

  it('serves traditional festivals with celebration, customs, and historical significance', () => {
    const allRes = createMockRes();
    listFestivals({ query: {} }, allRes);
    assert.equal(allRes.statusCode, 200);
    assert.equal(allRes.body.seasons.length, 5);
    assert.ok(allRes.body.festivals.length >= 6);

    const harvestRes = createMockRes();
    listFestivals({ query: { season: 'Harvest' } }, harvestRes);
    assert.equal(harvestRes.statusCode, 200);
    assert.ok(harvestRes.body.festivals.length >= 2);
    assert.ok(harvestRes.body.festivals.every((f) => f.season === 'Harvest'));

    const searchRes = createMockRes();
    listFestivals({ query: { q: 'Sangam' } }, searchRes);
    assert.equal(searchRes.statusCode, 200);
    assert.equal(searchRes.body.festivals.length, 1);
    assert.match(searchRes.body.festivals[0].name, /Pongal/i);
  });

  it('serves traditional foods, regional dishes, recipes, and food culture', () => {
    const allRes = createMockRes();
    listTraditionalFoods({ query: {} }, allRes);
    assert.equal(allRes.statusCode, 200);
    assert.equal(allRes.body.regions.length, 6);
    assert.ok(allRes.body.principles.length >= 4);
    assert.ok(allRes.body.dishes.length >= 6);

    const southRes = createMockRes();
    listTraditionalFoods({ query: { region: 'South India' } }, southRes);
    assert.equal(southRes.statusCode, 200);
    assert.ok(southRes.body.dishes.length >= 2);
    assert.ok(southRes.body.dishes.every((d) => d.region === 'South India'));

    const searchRes = createMockRes();
    listTraditionalFoods({ query: { q: 'sattu' } }, searchRes);
    assert.equal(searchRes.statusCode, 200);
    assert.equal(searchRes.body.dishes.length, 1);
    assert.match(searchRes.body.dishes[0].dishName, /Litti Chokha/i);
  });

  it('serves traditional arts and crafts across pottery, weaving, painting, and handicrafts', () => {
    const allRes = createMockRes();
    listArtsAndCrafts({ query: {} }, allRes);
    assert.equal(allRes.statusCode, 200);
    assert.equal(allRes.body.disciplines.length, 6);
    assert.ok(allRes.body.items.length >= 6);

    const potteryRes = createMockRes();
    listArtsAndCrafts({ query: { discipline: 'Pottery' } }, potteryRes);
    assert.equal(potteryRes.statusCode, 200);
    assert.equal(potteryRes.body.items.length, 1);
    assert.match(potteryRes.body.items[0].title, /Pottery/i);

    const searchRes = createMockRes();
    listArtsAndCrafts({ query: { q: 'Madhubani' } }, searchRes);
    assert.equal(searchRes.statusCode, 200);
    assert.equal(searchRes.body.items.length, 1);
    assert.equal(searchRes.body.items[0].discipline, 'Painting');
  });

  it('serves historical places across temples, monuments, heritage buildings, and cultural locations', () => {
    const allRes = createMockRes();
    listHistoricalPlaces({ query: {} }, allRes);
    assert.equal(allRes.statusCode, 200);
    assert.equal(allRes.body.placeTypes.length, 5);
    assert.ok(allRes.body.places.length >= 6);

    const templesRes = createMockRes();
    listHistoricalPlaces({ query: { type: 'Temples' } }, templesRes);
    assert.equal(templesRes.statusCode, 200);
    assert.ok(templesRes.body.places.length >= 2);
    assert.ok(templesRes.body.places.every((p) => p.placeType === 'Temples'));

    const searchRes = createMockRes();
    listHistoricalPlaces({ query: { q: 'Hampi' } }, searchRes);
    assert.equal(searchRes.statusCode, 200);
    assert.equal(searchRes.body.places.length, 1);
    assert.equal(searchRes.body.places[0].placeType, 'Monuments');
  });
});
