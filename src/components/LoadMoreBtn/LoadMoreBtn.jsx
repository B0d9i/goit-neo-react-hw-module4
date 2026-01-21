import styles from './LoadMoreBtn.module.css'

const LoadMoreBtn = ({ onClick, isLoading }) => {
  if (!onClick) {
    return null
  }

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.button}
        onClick={onClick}
        disabled={isLoading}
      >
        {isLoading ? 'Loading...' : 'Load more'}
      </button>
    </div>
  )
}

export default LoadMoreBtn

