import { useState } from "react";

import Layout from "../../components/Layout/Layout";
import HeroSellingPages from "../../components/HeroSellingPages/HeroSellingPages";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import FilterChips from "../../components/FilterChips/FilterChips";
import ProductCard from "../../components/ProductCard/ProductCard";

import games from "../../data/games";
import filters from "../../data/filters";

import dealsHero from "../../assets/images/deals-hero.jpg";

import "./Deals.css";

function Deals() {
  const [selectedFilters, setSelectedFilters] = useState({});
  const [sortOption, setSortOption] = useState("discount");

  const dealGames = games.filter((game) => game.deal);

  function handleFilterChange(filterId, value) {
    setSelectedFilters((currentFilters) => {
      const currentValues = currentFilters[filterId] || [];
      const isSelected = currentValues.includes(value);

      return {
        ...currentFilters,
        [filterId]: isSelected
          ? currentValues.filter((item) => item !== value)
          : [...currentValues, value],
      };
    });
  }

  function handleRemoveFilter(filterId, value) {
    setSelectedFilters((currentFilters) => ({
      ...currentFilters,
      [filterId]: currentFilters[filterId].filter((item) => item !== value),
    }));
  }

  function clearAllFilters() {
    setSelectedFilters({});
  }

  function matchesPrice(game, priceFilter) {
    if (priceFilter === "under-20") return game.price < 20;
    if (priceFilter === "20-40") return game.price >= 20 && game.price < 40;
    if (priceFilter === "40-60") return game.price >= 40 && game.price < 60;
    if (priceFilter === "60-plus") return game.price >= 60;

    return true;
  }

  const filteredGames = dealGames.filter((game) => {
    const selectedPlatforms = selectedFilters.platforms || [];
    const selectedStores = selectedFilters.stores || [];
    const selectedGenres = selectedFilters.genre || [];
    const selectedPrices = selectedFilters.price || [];
    const selectedFeatures = selectedFilters.features || [];
    const selectedAvailability = selectedFilters.availability || [];

    const platformMatch =
      selectedPlatforms.length === 0 ||
      selectedPlatforms.some((platform) => game.platforms.includes(platform));

    const storeMatch =
      selectedStores.length === 0 || selectedStores.includes(game.store);

    const genreMatch =
      selectedGenres.length === 0 || selectedGenres.includes(game.genre);

    const priceMatch =
      selectedPrices.length === 0 ||
      selectedPrices.some((price) => matchesPrice(game, price));

    const featuresMatch =
      selectedFeatures.length === 0 ||
      selectedFeatures.every((feature) => game[feature]);

    const availabilityMatch =
      selectedAvailability.length === 0 ||
      selectedAvailability.includes(game.availability);

    return (
      platformMatch &&
      storeMatch &&
      genreMatch &&
      priceMatch &&
      featuresMatch &&
      availabilityMatch
    );
  });

  const sortedGames = [...filteredGames].sort((a, b) => {
    if (sortOption === "discount") return b.discount - a.discount;
    if (sortOption === "price-low") return a.price - b.price;
    if (sortOption === "price-high") return b.price - a.price;
    if (sortOption === "rating") return b.rating - a.rating;
    if (sortOption === "newest") return b.releaseYear - a.releaseYear;

    return Number(b.featured) - Number(a.featured);
  });

  return (
    <Layout>
      <HeroSellingPages
        title="Deals"
        description="Limited-time discounts on PC and console games"
        image={dealsHero}
      />

      <section className="catalog-page">
        <div className="container catalog-layout">
          <FilterSidebar
            filters={filters}
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
            showPlatformFilter
            showStoreFilter
          />

          <div className="catalog-content">
            <div className="catalog-toolbar">
              <p>{sortedGames.length} Deals</p>

              <div className="catalog-sort">
                <label htmlFor="sort">Sort by</label>

                <select
                  id="sort"
                  value={sortOption}
                  onChange={(event) => setSortOption(event.target.value)}
                >
                  <option value="discount">Biggest Discount</option>
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            <FilterChips
              filters={filters}
              selectedFilters={selectedFilters}
              onRemoveFilter={handleRemoveFilter}
              onClearAll={clearAllFilters}
            />

            <div className="catalog-grid">
              {sortedGames.map((game) => (
                <ProductCard key={game.id} product={game} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Deals;
