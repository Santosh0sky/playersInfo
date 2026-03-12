const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Player = sequelize.define('Player', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  dateOfBirth: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  photoUrl: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  birthplace: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  career: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  numberOfMatches: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  score: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  fifties: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  centuries: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  wickets: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  average: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0,
  },
}, {
  tableName: 'players',
  timestamps: true,
});

module.exports = Player;
