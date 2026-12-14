const passport = require('passport');
const mongoose = require('mongoose');

require('../models/user');
const User = mongoose.model('users');

// Register a new user.
const register = async (req, res) => {
    if (!req.body || !req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    const user = new User({
        name: req.body.name,
        email: req.body.email
    });

    // Protect the password before saving the user.
    user.setPassword(req.body.password);

    try {
        await user.save();

        // Generate a JWT after successful registration.
        return res.status(200).json({
            token: user.generateJWT()
        });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};

// Authenticate an existing user.
const login = (req, res, next) => {
    if (!req.body || !req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res.status(500).json({
                message: 'Authentication error'
            });
        }

        if (!user) {
            return res.status(401).json(info);
        }

        // Generate a JWT after successful authentication.
        return res.status(200).json({
            token: user.generateJWT()
        });

    })(req, res, next);
};

// Make both controller methods available to API routes.
module.exports = {
    register,
    login
};
