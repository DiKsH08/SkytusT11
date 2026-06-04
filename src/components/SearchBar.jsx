import { useEffect, useRef } from 'react'
import styles from './SearchBar.module.css'

function SearchBar({ searchQuery, onSearchChange }) {
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <label className={styles.searchBar}>
      <span>Search model</span>
      <input
        ref={inputRef}
        type="search"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="BMW M3, M8, X5..."
      />
    </label>
  )
}

export default SearchBar
