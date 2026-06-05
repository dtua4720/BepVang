const express  = require('express');
const router   = express.Router();
const upload   = require('../middlewares/upload.middleware');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  getPublishedPosts, getPostBySlug, getAllPosts,
  createPost, updatePost, deletePost,
  getPostCategories, createPostCategory,
} = require('../controllers/post.controller');

router.get('/categories',        getPostCategories);
router.post('/categories',       authenticate, authorize(1, 2), createPostCategory);
router.get('/',                  getPublishedPosts);
router.get('/all',               authenticate, authorize(1, 2), getAllPosts);
router.get('/:slug',             getPostBySlug);
router.post('/',                 authenticate, authorize(1, 2), upload.single('thumbnail'), createPost);
router.put('/:id',               authenticate, authorize(1, 2), upload.single('thumbnail'), updatePost);
router.delete('/:id',            authenticate, authorize(1),    deletePost);

module.exports = router;