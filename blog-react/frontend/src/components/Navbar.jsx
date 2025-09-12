import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token')
      const userData = localStorage.getItem('user')

      if (token && userData) {
        setUser(JSON.parse(userData))
      } else {
        setUser(null)
      }
    }

    checkAuth()

    window.addEventListener('userChanged', checkAuth)

    return () => window.removeEventListener('userChanged', checkAuth)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.dispatchEvent(new Event('userChanged'))
    setUser(null)
    window.location.href = '/'
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h2>MonBlog</h2>
          </Link>
        </div>

        <ul className="navbar-menu">
  <li className="navbar-item">
    <Link to="/" className="navbar-link">Accueil</Link>
  </li>
  {user && (
    <li className="navbar-item">
      <Link to="/create" className="navbar-link">Créer un article</Link>
    </li>
  )}
  <li className="navbar-item">
    <a href="#" className="navbar-link">Articles</a>
  </li>
  <li className="navbar-item">
    <a href="#" className="navbar-link">À propos</a>
  </li>
</ul>

        <div className="navbar-auth">
          {user ? (
            <div className="user-menu">
              <span className="welcome-text">Salut, {user.username} !</span>
              <button onClick={handleLogout} className="btn-logout">
                Déconnexion
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-login">Se connecter</Link>
              <Link to="/register" className="btn-signup">S'inscrire</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar