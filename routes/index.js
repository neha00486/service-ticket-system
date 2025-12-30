const express = require('express');
const router = express.Router();
const { Ticket, User } = require('../models');

const isAuthenticated = (req, res, next) => {
    if (req.session.user) return next();
    res.redirect('/auth/login');
};

const isAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'admin') return next();
    res.redirect('/dashboard');
};

router.get('/', (req, res) => {
    if (req.session.user) {
        return req.session.user.role === 'admin' ? res.redirect('/admin') : res.redirect('/dashboard');
    }
    res.redirect('/auth/login');
});

router.get('/dashboard', isAuthenticated, async (req, res) => {
    try {
        const tickets = await Ticket.findAll({
            where: { userId: req.session.user.id },
            order: [['createdAt', 'DESC']]
        });
        res.render('dashboard-user', { tickets, user: req.session.user });
    } catch (err) {
        console.error(err);
        res.send('Error loading dashboard');
    }
});

router.get('/admin', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const tickets = await Ticket.findAll({
            include: [{ model: User, as: 'creator', attributes: ['username'] }],
            order: [['createdAt', 'DESC']]
        });

        // Analytics Data
        const total = tickets.length;
        const open = tickets.filter(t => t.status === 'Open').length;
        const inProgress = tickets.filter(t => t.status === 'In Progress').length;
        const resolved = tickets.filter(t => t.status === 'Resolved').length;

        res.render('dashboard-admin', { tickets, stats: { total, open, inProgress, resolved }, user: req.session.user });
    } catch (err) {
        console.error(err);
        res.send('Error loading admin dashboard');
    }
});

module.exports = router;
