const express    = require('express');
const router     = express.Router();
const upload     = require('../middlewares/upload.middleware');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  getCategories, createCategory, updateCategory, deleteCategory,
  getMenuItems, getMenuItem, createMenuItem, updateMenuItem,
  softDeleteMenuItem, restoreMenuItem, forceDeleteMenuItem,
} = require('../controllers/menu.controller');

// ---- DANH MỤC ----
router.get('/categories',            getCategories);
router.post('/categories',           authenticate, authorize(1, 2), upload.single('image'), createCategory);
router.put('/categories/:id',        authenticate, authorize(1, 2), upload.single('image'), updateCategory);
router.delete('/categories/:id',     authenticate, authorize(1),    deleteCategory);

// ---- MÓN ĂN ----
router.get('/',                      getMenuItems);
router.get('/:id',                   getMenuItem);
router.post('/',   authenticate, authorize(1, 2), upload.single('image'), createMenuItem);
router.put('/:id', authenticate, authorize(1, 2), upload.single('image'), updateMenuItem);
router.patch('/:id/delete',          authenticate, authorize(1, 2), softDeleteMenuItem);
router.patch('/:id/restore',         authenticate, authorize(1, 2), restoreMenuItem);
router.delete('/:id/force',          authenticate, authorize(1),    forceDeleteMenuItem);

module.exports = router;