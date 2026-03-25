const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const StudySession = sequelize.define('StudySession', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id',
    },
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  duration: {
    type: DataTypes.INTEGER, // in minutes
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
}, {
  timestamps: false,
});

StudySession.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(StudySession, { foreignKey: 'user_id' });

module.exports = StudySession;
