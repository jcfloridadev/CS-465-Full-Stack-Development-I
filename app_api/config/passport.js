const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');

// Load the registered User model.
require('../models/user');
const User = mongoose.model('users');

// Configure Passport to authenticate using email and password.
passport.use(new LocalStrategy({
    usernameField: 'email'
}, async (username, password, done) => {
    try {
        // Find the registered user by email address.
        const user = await User.findOne({
            email: username
        });

        // Reject authentication if the user does not exist.
        if (!user) {
            return done(null, false, {
                message: 'Incorrect email or password.'
            });
        }

        // Reject authentication if the password is incorrect.
        if (!user.validPassword(password)) {
            return done(null, false, {
                message: 'Incorrect email or password.'
            });
        }

        // Authentication was successful.
        return done(null, user);

    } catch (err) {
        return done(err);
    }
}));
