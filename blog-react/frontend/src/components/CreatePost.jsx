
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './CreatePost.css'

function CreatePost() {
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const token = localStorage.getItem('token')
    if (!token) {
      setError('Vous devez être connecté pour créer un article')
      setLoading(false)
      return
    }

    try {
      const response = await axios.post(
        'http://localhost:3000/api/posts', 
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )

      navigate(`/post/${response.data.id}`)

    } catch (error) {
      if (error.response?.status === 401) {
        setError('Vous devez être connecté pour créer un article')
      } else {
        setError(error.response?.data?.message || 'Erreur lors de la création de l\'article')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-post-container">
      <div className="create-post-card">
        <h1>Créer un nouvel article</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Titre de l'article</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Entrez le titre de votre article"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="content">Contenu</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
              rows="10"
              placeholder="Rédigez le contenu de votre article..."
            />
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              onClick={() => navigate('/')} 
              className="btn-cancel"
            >
              Annuler
            </button>
            <button 
              type="submit" 
              disabled={loading || !formData.title.trim() || !formData.content.trim()} 
              className="btn-submit"
            >
              {loading ? 'Publication...' : 'Publier l\'article'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePost