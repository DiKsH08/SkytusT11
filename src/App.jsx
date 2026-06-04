import { useEffect, useMemo, useState } from 'react'
import styles from './App.module.css'
import { bmwMCars } from './data/bmwMCars'
import SearchBar from './components/SearchBar'
import FilterPanel from './components/FilterPanel'
import ProductGrid from './components/ProductGrid'
import NoResults from './components/NoResults'

const PRICE_LIMITS = [5723220, 14308050]
const HP_LIMITS = [450, 620]

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [priceRange, setPriceRange] = useState(PRICE_LIMITS)
  const [horsepowerRange, setHorsepowerRange] = useState(HP_LIMITS)
  const [sortOrder, setSortOrder] = useState('price-asc')

  const filteredCars = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    return [...bmwMCars]
      .filter((car) => car.name.toLowerCase().includes(normalizedQuery))
      .filter((car) => selectedType === 'All' || car.type === selectedType)
      .filter((car) => car.price >= priceRange[0] && car.price <= priceRange[1])
      .filter((car) => car.hp >= horsepowerRange[0] && car.hp <= horsepowerRange[1])
      .sort((firstCar, secondCar) => {
        if (sortOrder === 'price-desc') {
          return secondCar.price - firstCar.price
        }

        if (sortOrder === 'hp-desc') {
          return secondCar.hp - firstCar.hp
        }

        if (sortOrder === '0-60-asc') {
          return firstCar.zeroToSixty - secondCar.zeroToSixty
        }

        return firstCar.price - secondCar.price
      })
  }, [horsepowerRange, priceRange, searchQuery, selectedType, sortOrder])

  useEffect(() => {
    document.title = `BMW M Finder (${filteredCars.length})`
  }, [filteredCars.length, horsepowerRange, priceRange, searchQuery, selectedType, sortOrder])

  return (
    <main className={styles.app}>
      <section className={styles.header}>
        <p className={styles.eyebrow}>BMW M Listing</p>
        <h1>Search the M garage</h1>
        <p className={styles.subtitle}>
          Compare BMW M cars by body style, price, horsepower, and sprint time.
        </p>
      </section>

      <section className={styles.controls} aria-label="Search and filters">
        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <FilterPanel
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          priceLimits={PRICE_LIMITS}
          horsepowerRange={horsepowerRange}
          onHorsepowerRangeChange={setHorsepowerRange}
          horsepowerLimits={HP_LIMITS}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />
      </section>

      <section className={styles.resultsHeader} aria-live="polite">
        <h2>{filteredCars.length} BMW M cars found</h2>
      </section>

      {filteredCars.length > 0 ? (
        <ProductGrid cars={filteredCars} />
      ) : (
        <NoResults />
      )}
    </main>
  )
}

export default App
