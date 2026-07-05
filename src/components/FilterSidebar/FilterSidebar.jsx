import { ChevronDown } from "lucide-react";
import "./FilterSidebar.css";

function FilterSidebar({
  filters,
  selectedFilters,
  onFilterChange,
  showPlatformFilter = false,
  showStoreFilter = false,
}) {
  const visibleFilters = filters.filter((filter) => {
    if (filter.id === "platforms") {
      return showPlatformFilter;
    }

    if (filter.id === "stores") {
      return showStoreFilter;
    }

    return true;
  });

  return (
    <aside className="filter-sidebar">
      <h2 className="filter-sidebar__title">Filters</h2>

      {visibleFilters.map((filter) => (
        <div key={filter.id} className="filter-group">
          <div className="filter-group__header">
            <h3>{filter.label}</h3>
            <ChevronDown size={15} />
          </div>

          <div className="filter-group__options">
            {filter.options.map((option) => {
              const isChecked =
                selectedFilters[filter.id]?.includes(option.value) || false;

              return (
                <label key={option.value} className="filter-option">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onFilterChange(filter.id, option.value)}
                  />

                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}

export default FilterSidebar;
