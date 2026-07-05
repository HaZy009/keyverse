import { useState } from "react";

import Layout from "../../components/Layout/Layout";
import HeroSellingPages from "../../components/HeroSellingPages/HeroSellingPages";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import FilterChips from "../../components/FilterChips/FilterChips";
import ProductCard from "../../components/ProductCard/ProductCard";

import platforms from "../../data/platforms";

import games from "../../data/games";
import filters from "../../data/filters";

import "./PlayStation.css";

function PlayStation() {
  const [selectedFilters, setSelectedFilters] = useState({});
  const [sortOption, setSortOption] = useState("featured");

  const playstationPlatform = platforms.find(
    (platform) => platform.id === "playstation",
  );

  const playstationGames = games.filter((game) =>
    game.platforms.includes("PlayStation"),
  );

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

  const filteredGames = playstationGames.filter((game) => {
    const selectedGenres = selectedFilters.genre || [];
    const selectedPrices = selectedFilters.price || [];
    const selectedFeatures = selectedFilters.features || [];
    const selectedAvailability = selectedFilters.availability || [];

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

    return genreMatch && priceMatch && featuresMatch && availabilityMatch;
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
        title={playstationPlatform.title}
        description={playstationPlatform.description}
        image={playstationPlatform.hero}
      />

      <section className="catalog-page">
        <div className="container catalog-layout">
          <FilterSidebar
            filters={filters}
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
          />

          <div className="catalog-content">
            <div className="catalog-toolbar">
              <p>{sortedGames.length} games available</p>

              <div className="catalog-sort">
                <label htmlFor="sort">Sort:</label>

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
                <ProductCard key={game.id} product={game} badge="PlayStation" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default PlayStation;
