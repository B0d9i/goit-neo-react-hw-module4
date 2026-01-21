import styles from './ErrorMessage.module.css'

const ErrorMessage = ({ message = 'Something went wrong. Please try again later.' }) => {
  return (
    <div className={styles.error}>
      <p className={styles.errorText}>{message}</p>
    </div>
  )
}

export default ErrorMessage

