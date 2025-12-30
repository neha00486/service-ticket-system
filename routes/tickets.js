const express = require('express');
const router = express.Router();
const { Ticket } = require('../models');

// Middleware to ensure logged in
const isAuthenticated = (req, res, next) => {
    if (req.session.user) return next();
    res.redirect('/auth/login');
};

router.use(isAuthenticated);

router.post('/create', async (req, res) => {
    try {
        const { title, description, priority } = req.body;
        await Ticket.create({
            title,
            description,
            priority,
            userId: req.session.user.id
        });
        res.redirect('/dashboard');
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard?error=creation_failed');
    }
});

router.post('/update/:id', async (req, res) => {
    // Only admins
    if (req.session.user.role !== 'admin') return res.status(403).send('Unauthorized');

    try {
        const { status } = req.body;
        await Ticket.update({ status }, { where: { id: req.params.id } });
        res.redirect('/admin');
    } catch (err) {
        console.error(err);
        res.redirect('/admin?error=update_failed');
    }
});

module.exports = router;
