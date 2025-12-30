const Sequelize = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../database.sqlite'),
    logging: false
});

const User = require('./User')(sequelize);
const Ticket = require('./Ticket')(sequelize);

// Relations
// A User creates many tickets
User.hasMany(Ticket, { foreignKey: 'userId', as: 'tickets' });
Ticket.belongsTo(User, { foreignKey: 'userId', as: 'creator' });

// Ensure DB is synced (in a real app, use migrations)
sequelize.sync();

module.exports = { sequelize, User, Ticket };
