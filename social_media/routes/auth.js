const express = require('express');
const router = express.Router();
const { requireGuest } = require('../middlewares/auth');
const authController = require('../controllers/authController');

router.get('/login', requireGuest, authController.showLogin);
router.get('/signup', requireGuest, authController.showSignup);
router.post('/register', requireGuest, authController.register);
router.post('/login', requireGuest, authController.login);
router.get('/logout', authController.logout);

module.exports = router;