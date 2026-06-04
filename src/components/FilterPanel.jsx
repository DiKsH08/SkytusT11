import styles from './FilterPanel.module.css'

const TYPES = ['All', 'Sedan', 'Coupe', 'SUV', 'Convertible']
const SORT_OPTIONS = [
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'hp-desc', label: 'Horsepower: high to low' },
  { value: '0-60-asc', label: '0-60: quickest first' },
]

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function FilterPanel({
  selectedType,
  onTypeChange,
  priceRange,
  onPriceRangeChange,
  priceLimits,
  horsepowerRange,
  onHorsepowerRangeChange,
  horsepowerLimits,
  sortOrder,
  onSortOrderChange,
}) {
  const updateRange = (range, setter, index, value) => {
    const nextRange = [...range]
    nextRange[index] = Number(value)

    if (nextRange[0] > nextRange[1]) {
      nextRange[index === 0 ? 1 : 0] = Number(value)
    }

    setter(nextRange)
  }

  return (
    <div className={styles.panel}>
      <fieldset className={styles.group}>
        <legend>Type</legend>
        <div className={styles.typeGrid}>
          {TYPES.map((type) => (
            <label key={type} className={styles.typeOption}>
              <input
                type="radio"
                name="type"
                value={type}
                checked={selectedType === type}
                onChange={(event) => onTypeChange(event.target.value)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.group}>
        <label htmlFor="min-price">Price range</label>
        <div className={styles.rangeLabels}>
          <span>{currencyFormatter.format(priceRange[0])}</span>
          <span>{currencyFormatter.format(priceRange[1])}</span>
        </div>
        <div className={styles.dualRange}>
          <input
            id="min-price"
            type="range"
            min={priceLimits[0]}
            max={priceLimits[1]}
            step="1000"
            value={priceRange[0]}
            onChange={(event) => updateRange(priceRange, onPriceRangeChange, 0, event.target.value)}
          />
          <input
            aria-label="Maximum price"
            type="range"
            min={priceLimits[0]}
            max={priceLimits[1]}
            step="1000"
            value={priceRange[1]}
            onChange={(event) => updateRange(priceRange, onPriceRangeChange, 1, event.target.value)}
          />
        </div>
      </div>

      <div className={styles.group}>
        <label htmlFor="min-hp">Horsepower range</label>
        <div className={styles.rangeLabels}>
          <span>{horsepowerRange[0]} hp</span>
          <span>{horsepowerRange[1]} hp</span>
        </div>
        <div className={styles.dualRange}>
          <input
            id="min-hp"
            type="range"
            min={horsepowerLimits[0]}
            max={horsepowerLimits[1]}
            step="5"
            value={horsepowerRange[0]}
            onChange={(event) =>
              updateRange(horsepowerRange, onHorsepowerRangeChange, 0, event.target.value)
            }
          />
          <input
            aria-label="Maximum horsepower"
            type="range"
            min={horsepowerLimits[0]}
            max={horsepowerLimits[1]}
            step="5"
            value={horsepowerRange[1]}
            onChange={(event) =>
              updateRange(horsepowerRange, onHorsepowerRangeChange, 1, event.target.value)
            }
          />
        </div>
      </div>

      <label className={styles.group}>
        <span>Sort</span>
        <select value={sortOrder} onChange={(event) => onSortOrderChange(event.target.value)}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default FilterPanel
