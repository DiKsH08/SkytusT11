import ProductCard from './ProductCard'
import styles from './ProductGrid.module.css'

function ProductGrid({ cars }) {
  return (
    <div className={styles.grid}>
      {cars.map((car) => (
        <ProductCard key={car.id} car={car} />
      ))}
    </div>
  )
}

export default ProductGrid
