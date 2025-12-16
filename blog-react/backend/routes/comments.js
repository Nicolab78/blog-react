const express = require('express');
const router = express.Router();
const commentController = require('../controller/commentController');
const authController = require('../controller/authController');

router.get('/post/:postId', commentController.getCommentsByPostId);     
router.get('/user/:userId', commentController.getCommentsByUserId);     

router.post('/post/:postId', authController.verifyToken, commentController.createComment);    
router.delete('/:id', authController.verifyToken, commentController.deleteComment);           

module.exports = router;