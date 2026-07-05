import { X } from "lucide-react";
import "./FilterChips.css";

function FilterChips({ filters, selectedFilters, onRemoveFilter, onClearAll }) {
  const activeChips = filters.flatMap((filter) =>
    (selectedFilters[filter.id] || []).map((value) => {
      const option = filter.options.find((item) => item.value === value);

      return {
        filterId: filter.id,
        value,
        label: option?.label || value,
      };
    }),
  );

  if (activeChips.length === 0) {
    return null;
  }

  return (
    <div className="filter-chips">
      <div className="filter-chips__list">
        {activeChips.map((chip) => (
          <button
            key={`${chip.filterId}-${chip.value}`}
            className="filter-chip"
            type="button"
            onClick={() => onRemoveFilter(chip.filterId, chip.value)}
          >
            <span>{chip.label}</span>
            <X size={14} />
          </button>
        ))}
      </div>

      <button
        className="filter-chips__clear"
        type="button"
        onClick={onClearAll}
      >
        Clear All
      </button>
    </div>
  );
}

export default FilterChips;
