import Modal from 'react-modal'
import styles from './ImageModal.module.css'

Modal.setAppElement('#root')

const ImageModal = ({ isOpen, onClose, image }) => {
  if (!image) {
    return null
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={styles.modal}
      overlayClassName={styles.overlay}
      contentLabel="Image Modal"
    >
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
          ×
        </button>
        <img
          src={image.urls.regular}
          alt={image.alt_description || 'Image'}
          className={styles.modalImage}
        />
        <div className={styles.imageInfo}>
          <div className={styles.infoRow}>
            <span className={styles.label}>Author:</span>
            <span className={styles.value}>{image.user.name}</span>
          </div>
          {image.description && (
            <div className={styles.infoRow}>
              <span className={styles.label}>Description:</span>
              <span className={styles.value}>{image.description}</span>
            </div>
          )}
          <div className={styles.infoRow}>
            <span className={styles.label}>Likes:</span>
            <span className={styles.value}>❤️ {image.likes}</span>
          </div>
          {image.user.portfolio_url && (
            <div className={styles.infoRow}>
              <span className={styles.label}>Portfolio:</span>
              <a
                href={image.user.portfolio_url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                View portfolio
              </a>
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default ImageModal

