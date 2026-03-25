const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Reward = sequelize.define('Reward', {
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
  points: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  streak: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  badges: {
    type: DataTypes.JSON, // Use JSON type for flexible badges
    defaultValue: [],
  },
}, {
  timestamps: true,
  createdAt: false,
  updatedAt: 'updated_at',
});

Reward.belongsTo(User, { foreignKey: 'user_id' });
User.hasOne(Reward, { foreignKey: 'user_id' });

module.exports = Reward;
