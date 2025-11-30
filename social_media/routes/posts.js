const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const postController = require('../controllers/postController');

router.get('/upload', requireAuth, postController.showUpload);
router.post('/upload', requireAuth, upload.single('image'), postController.createPost);
router.post('/:id/like', requireAuth, postController.likePost);
router.post('/:id/comment', requireAuth, postController.addComment);

module.exports = router;