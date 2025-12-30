const express = require('express');
const router = express.Router();
const { User } = require('../models');

router.get('/login', (req, res) => res.render('login', { error: null }));
router.get('/register', (req, res) => res.render('register', { error: null }));

router.post('/register', async (req, res) => {
    try {
        const { username, password, role } = req.body;
        // Simple validation
        if (!username || !password) return res.render('register', { error: 'Missing fields' });

        await User.create({ username, password, role: role || 'user' });
        res.redirect('/auth/login');
    } catch (err) {
        console.error(err);
        res.render('register', { error: 'Username already taken or error occurred' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ where: { username } });

        if (!user || !(await user.validatePassword(password))) {
            return res.render('login', { error: 'Invalid credentials' });
        }

        req.session.user = { id: user.id, username: user.username, role: user.role };

        if (user.role === 'admin') {
            return res.redirect('/admin');
        } else {
            return res.redirect('/dashboard');
        }
    } catch (err) {
        console.error(err);
        res.render('login', { error: 'Login failed' });
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/auth/login');
    });
});

module.exports = router;
