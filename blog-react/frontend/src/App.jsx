import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import Navbar from './components/Navbar'
import PostDetail from './components/PostDetail'
import Register from './auth/Register'
import Login from './auth/Login'
import CreatePost from './components/CreatePost'

function Home() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/posts')
        setArticles(response.data)
        setLoading(false)
      } catch (error) {
        console.error('Erreur:', error)
        setError('Erreur lors du chargement des articles')
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  if (loading) return <div className="loading">Chargement...</div>
  if (error) return <div className="error">{error}</div>

  return (
 <div className="blog-container">
   <header className="blog-header">
     <h1>Mon Blog React + Node.js</h1>
     <p>Propulsé par PostgreSQL</p>
   </header>

   <main className="articles-container">
     <h2>Articles récents</h2>
     
     {articles.length === 0 ? (
       <p>Aucun article trouvé</p>
     ) : (
       <div className="articles-grid">
         {articles.map((article) => (
           <Link key={article.id} to={`/post/${article.id}`} style={{textDecoration: 'none', color: 'inherit'}}>
             <article className="article-card">
               <h3>{article.title}</h3>
               <div className="article-meta">
                 <span className="author">Par {article.username}</span>
                 <span className="date">
                   {new Date(article.created_at).toLocaleDateString('fr-FR')}
                 </span>
               </div>
             </article>
           </Link>
         ))}
       </div>
     )}
   </main>
 </div>
)
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create" element={<CreatePost />} />
      </Routes>
    </Router>
  )
}

export default App