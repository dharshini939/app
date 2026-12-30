import { useEffect, useState } from 'react';
import {
  FoodIcon,
  HeartHandshakeIcon,
  SearchIcon,
  SparklesIcon,
} from '../components/Icons.jsx';
import {
  FOOD_CULTURE_PRINCIPLES,
  FOOD_REGIONS,
  TRADITIONAL_FOODS_DATA,
} from '../data/traditionalFoodsData.js';
import { fetchTraditionalFoods } from '../services/api.js';

export default function TraditionalFoodPage() {
  const [dishes, setDishes] = useState(TRADITIONAL_FOODS_DATA);
  const [principles, setPrinciples] = useState(FOOD_CULTURE_PRINCIPLES);
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [expandedId, setExpandedId] = useState(TRADITIONAL_FOODS_DATA[0].id);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchTraditionalFoods()
      .then((res) => {
        if (Array.isArray(res?.dishes) && res.dishes.length > 0) {
          setDishes(res.dishes);
        }
        if (Array.isArray(res?.principles) && res.principles.length > 0) {
          setPrinciples(res.principles);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = dishes.filter((item) => {
    const matchesRegion = selectedRegion === 'All' || item.region === selectedRegion;
    const q = query.toLowerCase();
    const matchesQuery =
      item.dishName.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.foodCulture.toLowerCase().includes(q) ||
      item.ingredients.some((ing) => ing.toLowerCase().includes(q));
    return matchesRegion && matchesQuery;
  });

  return (
    <div>
      <section className="hero-card">
        <div>
          <span className="hero-eyebrow">
            <FoodIcon />
            Phase 14 · Traditional Food
          </span>
          <h1 className="hero-title">Traditional Foods, Regional Dishes, Recipes &amp; Food Culture.</h1>
          <p className="hero-subtitle">
            Celebrate India’s culinary heritage—from heirloom millet staples and earthen-pot harvest sweets to
            authentic regional recipes and the zero-waste ethos of banana-leaf dining.
          </p>
        </div>
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Indian Food Culture &amp; Culinary Ethos</h2>
          <p className="section-subtitle">
            Time-tested traditions uniting nutrition, seasonal harmony, and shared hospitality.
          </p>
        </div>
      </div>

      <section className="card-grid">
        {principles.map((item) => (
          <article key={item.title} className="card">
            <div className="card-icon green">
              <HeartHandshakeIcon />
            </div>
            <div className="card-title-row">
              <h3>{item.title}</h3>
              <span className="tag-pill">{item.tag}</span>
            </div>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <div className="section-header">
        <div>
          <h2 className="section-title">Regional Dishes &amp; Authentic Recipes</h2>
          <p className="section-subtitle">
            Filter by region or search by dish, ingredient, or culinary tradition.
          </p>
        </div>
      </div>

      <div className="chip-row" role="tablist" aria-label="Filter dishes by region">
        {FOOD_REGIONS.map((region) => (
          <button
            key={region}
            type="button"
            className={`filter-chip ${selectedRegion === region ? 'active' : ''}`}
            onClick={() => setSelectedRegion(region)}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="toolbar">
        <div className="input-wrap">
          <span className="input-icon">
            <SearchIcon />
          </span>
          <input
            type="search"
            className="text-input with-icon"
            placeholder="Search Pongal, Avial, Dal Baati, Litti Chokha, Ragi, Sarson..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <h3>No matching regional dishes found</h3>
          <p style={{ marginTop: '0.4rem' }}>Try another ingredient or select All regions.</p>
        </div>
      ) : (
        <section className="card-grid">
          {filtered.map((dish) => {
            const isExpanded = expandedId === dish.id;
            return (
              <article key={dish.id} className="card">
                <div className="card-icon amber">
                  {dish.category === 'Festive Dish' ? <SparklesIcon /> : <FoodIcon />}
                </div>
                <div className="card-title-row">
                  <h3>{dish.dishName}</h3>
                  <span className="tag-pill">{dish.region}</span>
                </div>
                <p>{dish.description}</p>

                <div className="heritage-meta-row">
                  <span>{dish.category}</span>
                  <small>Prep &amp; Cook: {dish.prepTime}</small>
                </div>

                {isExpanded && (
                  <div className="heritage-detail-box">
                    <div>
                      <strong>Key Ingredients</strong>
                      <ul className="recipe-list">
                        {dish.ingredients.map((ing) => (
                          <li key={ing}>{ing}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <strong>Traditional Recipe</strong>
                      <ol className="recipe-list">
                        {dish.recipeSteps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <strong>Food Culture</strong>
                      <p>{dish.foodCulture}</p>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ marginTop: '0.85rem', width: '100%' }}
                  onClick={() => setExpandedId(isExpanded ? null : dish.id)}
                >
                  {isExpanded ? 'Hide Recipe & Culture' : 'View Recipe & Food Culture'}
                </button>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
