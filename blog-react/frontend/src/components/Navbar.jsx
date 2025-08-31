import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>MonBlog</h2>
        </div>
        
        <ul className="navbar-menu">
          <li className="navbar-item">
            <a href="#" className="navbar-link active">Accueil</a>
          </li>
          <li className="navbar-item">
            <a href="#" className="navbar-link">Articles</a>
          </li>
          <li className="navbar-item">
            <a href="#" className="navbar-link">À propos</a>
          </li>
          <li className="navbar-item">
            <a href="#" className="navbar-link">Contact</a>
          </li>
        </ul>
        
        <div className="navbar-auth">
          <button className="btn-login">Se connecter</button>
          <button className="btn-signup">S'inscrire</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar