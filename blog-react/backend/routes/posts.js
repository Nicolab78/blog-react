// routes/posts.js
const express = require('express');
const router = express.Router();
const postController = require('../controller/postController');
const authController = require('../controller/authController');

router.get('/', postController.getAllPosts);           
router.get('/:id', postController.getPostById);        
router.post('/', authController.verifyToken, postController.createPost); 
router.put('/:id', authController.verifyToken, postController.updatePost);
router.delete('/:id', authController.verifyToken, postController.deletePost);   

module.exports = router;