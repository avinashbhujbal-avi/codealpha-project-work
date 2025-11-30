const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/auth');
const postController = require('../controllers/postController');

router.get('/', requireAuth, postController.showHome);

module.exports = router;