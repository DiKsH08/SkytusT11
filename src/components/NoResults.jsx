import styles from './NoResults.module.css'

function NoResults() {
  return (
    <div className={styles.empty}>
      <h2>No BMW M cars match your filters</h2>
      <p>Adjust the search, body style, price, or horsepower range.</p>
    </div>
  )
}

export default NoResults
