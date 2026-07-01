const express = require('express');
const router = express.Router();

const {
  login,
  seedAdmin
} = require('../controllers/adminController');

router.post('/login', login);
router.post('/seed', seedAdmin);

module.exports = router;