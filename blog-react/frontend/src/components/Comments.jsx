import { useState, useEffect } from 'react'
import axios from 'axios'
import './Comments.css'

function Comments({ postId }) {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState(null)

  useEffect(() => {

    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }

    fetchComments()
  }, [postId])

  const fetchComments = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/api/comments/post/${postId}`)
      setComments(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Erreur lors du chargement des commentaires:', error)
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!user) {
      setError('Vous devez être connecté pour commenter')
      return
    }

    if (!newComment.trim()) {
      setError('Le commentaire ne peut pas être vide')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(
        `http://localhost:3000/api/comments/post/${postId}`,
        { content: newComment },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )

      setComments([...comments, response.data])
      setNewComment('')
    } catch (error) {
      setError(error.response?.data?.message || 'Erreur lors de l\'ajout du commentaire')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (commentId) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce commentaire ?')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:3000/api/comments/${commentId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      setComments(comments.filter(comment => comment.id !== commentId))
    } catch (error) {
      setError(error.response?.data?.message || 'Erreur lors de la suppression')
    }
  }

  if (loading) {
    return <div className="comments-loading">Chargement des commentaires...</div>
  }

  return (
    <div className="comments-section">
      <h3>Commentaires ({comments.length})</h3>

      {/* Formulaire pour ajouter un commentaire */}
      {user ? (
        <form onSubmit={handleSubmit} className="comment-form">
          {error && <div className="error-message">{error}</div>}
          <div className="comment-input-group">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Ajouter un commentaire..."
              rows="3"
              disabled={submitting}
            />
            <button 
              type="submit" 
              disabled={submitting || !newComment.trim()}
              className="comment-submit-btn"
            >
              {submitting ? 'Ajout...' : 'Commenter'}
            </button>
          </div>
        </form>
      ) : (
        <div className="login-prompt">
          <p>Connectez-vous pour laisser un commentaire</p>
        </div>
      )}

      {/* Liste des commentaires */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">Aucun commentaire pour le moment.</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-header">
                <span className="comment-author">{comment.username}</span>
                <span className="comment-date">
                  {new Date(comment.created_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
                {user && user.id === comment.user_id && (
                  <button 
                    onClick={() => handleDelete(comment.id)}
                    className="comment-delete-btn"
                    title="Supprimer ce commentaire"
                  >
                    ×
                  </button>
                )}
              </div>
              <div className="comment-content">
                {comment.content}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Comments