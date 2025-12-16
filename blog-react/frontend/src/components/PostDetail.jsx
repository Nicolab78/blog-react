import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import './PostDetail.css'
import Comments from './Comments'


function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

useEffect(() => {
  const fetchPost = async () => {
    try {
      console.log('ID reçu par useParams:', id)
      const response = await axios.get(`http://localhost:3000/api/posts/${id}`)
      console.log('Données reçues:', response.data)
      setPost(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Erreur complète:', error)
      console.error('Response error:', error.response?.data)
      console.error('Status:', error.response?.status)
      setError('Article non trouvé')
      setLoading(false)
    }
  }

  if (id) {
    fetchPost()
  }
}, [id])

  if (loading) return <div className="loading">Chargement de l'article...</div>
  if (error) return <div className="error">{error}</div>
  if (!post) return <div className="error">Article non trouvé</div>

  return (
    <div className="post-detail">
      <div className="post-detail-container">
        <Link to="/" className="back-link">
          ← Retour aux articles
        </Link>
        
        <article className="post-content">
          <header className="post-header">
            <h1>{post.title}</h1>
            <div className="post-meta">
              <span className="author">Par {post.username}</span>
              <span className="date">
                {new Date(post.created_at).toLocaleDateString('fr-FR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </header>
          
          <div className="post-body">
            <p>{post.content}</p>
          </div>
        </article>

        <Comments postId={parseInt(id)} />
      </div>
    </div>
  )
}

export default PostDetail