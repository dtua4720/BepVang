const express  = require('express');
const router   = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { getAllTables, createTable, updateTable, deleteTable } = require('../controllers/table.controller');

router.get('/',       getAllTables);
router.post('/',      authenticate, authorize(1),    createTable);
router.put('/:id',    authenticate, authorize(1, 2), updateTable);
router.delete('/:id', authenticate, authorize(1),    deleteTable);

module.exports = router;