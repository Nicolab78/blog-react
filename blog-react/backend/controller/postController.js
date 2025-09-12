// controllers/postController.js
const Post = require('../model/Post');

const postController = {

  getAllPosts: async (req, res) => {
    try {
      const posts = await Post.findAll();
      res.json(posts);
    } catch (error) {
      console.error('Erreur lors de la récupération des posts:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  },

  getPostById: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const post = await Post.findById(id);
      
      if (!post) {
        return res.status(404).json({ message: 'Article non trouvé' });
      }
      
      res.json(post);
    } catch (error) {
      console.error('Erreur lors de la récupération du post:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  },

createPost: async (req, res) => {
  try {
    const { title, content } = req.body;
    const users_id = req.user.userId; // Récupéré depuis le token JWT
    
    console.log('users_id depuis token:', users_id); // Debug
    
    if (!users_id) {
      return res.status(400).json({ message: 'Utilisateur non identifié' });
    }
    
    const newPost = await Post.create({ title, content, users_id });
    res.status(201).json(newPost);
  } catch (error) {
    console.error('Erreur lors de la création du post:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
},

  updatePost: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { title, content } = req.body;
      
      const updatedPost = await Post.update(id, { title, content });
      
      if (!updatedPost) {
        return res.status(404).json({ message: 'Article non trouvé' });
      }
      
      res.json(updatedPost);
    } catch (error) {
      console.error('Erreur lors de la mise à jour du post:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  },

  deletePost: async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deletedPost = await Post.delete(id);
      
      if (!deletedPost) {
        return res.status(404).json({ message: 'Article non trouvé' });
      }
      
      res.json({ message: 'Article supprimé avec succès' });
    } catch (error) {
      console.error('Erreur lors de la suppression du post:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  },

  searchPosts: async (req, res) => {
    try {
      const { q } = req.query;
      const posts = await Post.search(q);
      res.json(posts);
    } catch (error) {
      console.error('Erreur lors de la recherche:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  }
};

module.exports = postController;