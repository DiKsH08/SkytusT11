import styles from './ProductCard.module.css'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function ProductCard({ car }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageBlock}>
        <img src={car.imageUrl} alt={car.name} loading="lazy" />
        <span>{car.name}</span>
      </div>

      <div className={styles.cardBody}>
        <div className={styles.titleRow}>
          <h3>{car.name}</h3>
          <span className={`${styles.badge} ${styles[car.type.toLowerCase()]}`}>{car.type}</span>
        </div>

        <dl className={styles.specs}>
          <div>
            <dt>Price</dt>
            <dd>{currencyFormatter.format(car.price)}</dd>
          </div>
          <div>
            <dt>Horsepower</dt>
            <dd>{car.hp} hp</dd>
          </div>
          <div>
            <dt>0-60 mph</dt>
            <dd>{car.zeroToSixty.toFixed(1)} sec</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{car.year}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

export default ProductCard
