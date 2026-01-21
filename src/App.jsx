import { useState, useEffect } from 'react'
import axios from 'axios'
import { Toaster } from 'react-hot-toast'
import SearchBar from './components/SearchBar/SearchBar'
import ImageGallery from './components/ImageGallery/ImageGallery'
import Loader from './components/Loader/Loader'
import ErrorMessage from './components/ErrorMessage/ErrorMessage'
import LoadMoreBtn from './components/LoadMoreBtn/LoadMoreBtn'
import ImageModal from './components/ImageModal/ImageModal'
import styles from './App.module.css'

const UNSPLASH_API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY || 'YOUR_ACCESS_KEY_HERE'
const UNSPLASH_API_URL = 'https://api.unsplash.com/search/photos'

function App() {
  const [images, setImages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [selectedImage, setSelectedImage] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const fetchImages = async (searchQuery, pageNum = 1) => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await axios.get(UNSPLASH_API_URL, {
        params: {
          query: searchQuery,
          page: pageNum,
          per_page: 12,
          client_id: UNSPLASH_API_KEY,
        },
      })

      const { results, total_pages } = response.data

      if (pageNum === 1) {
        setImages(results)
      } else {
        setImages((prevImages) => [...prevImages, ...results])
      }

      setTotalPages(total_pages)
    } catch (err) {
      setError(
        err.response?.data?.errors?.[0] ||
          'Failed to fetch images. Please check your API key and try again.'
      )
      setImages([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery)
    setPage(1)
    setImages([])
    setTotalPages(0)
    fetchImages(searchQuery, 1)
  }

  const handleLoadMore = () => {
    if (page < totalPages) {
      const nextPage = page + 1
      setPage(nextPage)
      fetchImages(query, nextPage)
    }
  }

  const handleImageClick = (image) => {
    setSelectedImage(image)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedImage(null)
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCloseModal()
      }
    }

    if (isModalOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isModalOpen])

  const hasMore = page < totalPages && images.length > 0

  return (
    <div className={styles.app}>
      <Toaster position="top-right" />
      <SearchBar onSubmit={handleSearch} />
      <main className={styles.main}>
        {error && <ErrorMessage message={error} />}
        {!error && images.length > 0 && (
          <ImageGallery images={images} onImageClick={handleImageClick} />
        )}
        {isLoading && <Loader />}
        {!error && hasMore && (
          <LoadMoreBtn onClick={handleLoadMore} isLoading={isLoading} />
        )}
      </main>
      <ImageModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        image={selectedImage}
      />
    </div>
  )
}

export default App
