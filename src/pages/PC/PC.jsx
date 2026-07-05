import { useState } from "react";

import Layout from "../../components/Layout/Layout";
import HeroSellingPages from "../../components/HeroSellingPages/HeroSellingPages";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import FilterChips from "../../components/FilterChips/FilterChips";
import ProductCard from "../../components/ProductCard/ProductCard";

import platforms from "../../data/platforms";

import games from "../../data/games";
import filters from "../../data/filters";

import "./PC.css";

function PC() {
  const [selectedFilters, setSelectedFilters] = useState({});
  const [sortOption, setSortOption] = useState("featured");

  const pcPlatform = platforms.find((platform) => platform.id === "pc");

  const pcGames = games.filter((game) => game.platforms.includes("PC"));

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

  const filteredGames = pcGames.filter((game) => {
    const selectedStores = selectedFilters.stores || [];
    const selectedGenres = selectedFilters.genre || [];
    const selectedPrices = selectedFilters.price || [];
    const selectedFeatures = selectedFilters.features || [];
    const selectedAvailability = selectedFilters.availability || [];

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
      storeMatch &&
      genreMatch &&
      priceMatch &&
      featuresMatch &&
      availabilityMatch
    );
  });

  const sortedGames = [...filteredGames].sort((a, b) => {
    if (sortOption === "price-low") return a.price - b.price;
    if (sortOption === "price-high") return b.price - a.price;
    if (sortOption === "rating") return b.rating - a.rating;
    if (sortOption === "newest") return b.releaseYear - a.releaseYear;

    return Number(b.featured) - Number(a.featured);
  });

  return (
    <Layout>
      <HeroSellingPages
        title={pcPlatform.title}
        description={pcPlatform.description}
        image={pcPlatform.hero}
      />

      <section className="catalog-page">
        <div className="container catalog-layout">
          <FilterSidebar
            filters={filters}
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
            showStoreFilter
          />

          <div className="catalog-content">
            <div className="catalog-toolbar">
              <p>{sortedGames.length} Games</p>

              <div className="catalog-sort">
                <label htmlFor="sort">Sort by</label>

                <select
                  id="sort"
                  value={sortOption}
                  onChange={(event) => setSortOption(event.target.value)}
                >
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

export default PC;
