// controller/commentController.js
const Comment = require('../model/Comment');

const commentController = {
    
  getCommentsByPostId: async (req, res) => {
    try {
      const postId = parseInt(req.params.postId);
      const comments = await Comment.findByPostId(postId);
      res.json(comments);
    } catch (error) {
      console.error('Erreur lors de la récupération des commentaires:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  },

  createComment: async (req, res) => {
    try {
      const postId = parseInt(req.params.postId);
      const { content } = req.body;
      const user_id = req.user.userId;

      if (!content || !content.trim()) {
        return res.status(400).json({ message: 'Le contenu du commentaire est requis' });
      }

      const newComment = await Comment.create({
        post_id: postId,
        user_id,
        content: content.trim()
      });

      const commentWithUser = await Comment.findById(newComment.id);
      res.status(201).json(commentWithUser);
    } catch (error) {
      console.error('Erreur lors de la création du commentaire:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  },

  deleteComment: async (req, res) => {
    try {
      const commentId = parseInt(req.params.id);
      const userId = req.user.userId;

      const existingComment = await Comment.findById(commentId);
      if (!existingComment) {
        return res.status(404).json({ message: 'Commentaire non trouvé' });
      }

      if (existingComment.user_id !== userId) {
        return res.status(403).json({ message: 'Vous ne pouvez supprimer que vos propres commentaires' });
      }

      await Comment.delete(commentId);
      res.json({ message: 'Commentaire supprimé avec succès' });
    } catch (error) {
      console.error('Erreur lors de la suppression du commentaire:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  },

  getCommentsByUserId: async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const comments = await Comment.findByUserId(userId);
      res.json(comments);
    } catch (error) {
      console.error('Erreur lors de la récupération des commentaires utilisateur:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  }
};

module.exports = commentController;