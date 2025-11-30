const User = require('../models/User');
const bcrypt = require('bcryptjs');

const authController = {
//showlogin
  showLogin: (req, res) => {
    res.render('login', { 
      error: null,
      formData: {}
    });
  },
//signup
  showSignup: (req, res) => {
    res.render('signup', { 
      error: null,
      formData: {}
    });
  },
//register
 register: async (req, res) => {
    try {
      const { username, email, password, fullName } = req.body;

    
      const existingUser = await User.findOne({
        $or: [{ email }, { username }]
      });

      if (existingUser) {
        return res.render('signup', {
          error: 'User with this email or username already exists',
          formData: { username, email, fullName }
        });
      }

      
      const hashedPassword = await bcrypt.hash(password, 10);

    
      const user = new User({
        username,
        email,
        password: hashedPassword, 
        fullName
      });

      await user.save();
    
      // Set session
      req.session.user = {
        id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        profilePicture: user.profilePicture
      };

      req.session.message = { type: 'success', text: `Welcome to Instagram, ${user.username}!` };
      res.redirect('/');

    } catch (error) {
      console.error('Registration error:', error);
      res.render('signup', {
        error: 'Registration failed. Please try again.',
        formData: req.body
      });
    }
  },
//login
   login: async (req, res) => {
    try {
      const { email, password } = req.body;

      // Find user
      const user = await User.findOne({ email });
      if (!user) {
        return res.render('login', {
          error: 'Invalid email or password',
          formData: { email }
        });
      }

      
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.render('login', {
          error: 'Invalid email or password',
          formData: { email }
        });
      }
    

      // Set session
      req.session.user = {
        id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        profilePicture: user.profilePicture
      };

      req.session.message = { type: 'success', text: `Welcome back, ${user.username}!` };
      res.redirect('/');

    } catch (error) {
      console.error('Login error:', error);
      res.render('login', {
        error: 'Login failed. Please try again.',
        formData: { email: req.body.email }
      });
    }
  },
//logout
  logout: (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error('Logout error:', err);
      }
      res.redirect('/auth/login');
    });
  }
};

module.exports = authController;