const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/auth');
const userController = require('../controllers/userController');

router.get('/search', requireAuth, userController.searchUsers);
router.get('/:username', requireAuth, userController.showProfile);
router.post('/:id/follow', requireAuth, userController.followUser);

module.exports = router;