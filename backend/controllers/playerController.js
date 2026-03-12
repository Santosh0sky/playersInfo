const { Op } = require('sequelize');
const Player = require('../models/Player');

const createPlayer = async (req, res) => {
  try {
    const player = await Player.create(req.body);
    res.status(201).json({ message: 'Player created successfully', player });
  } catch (error) {
    res.status(400).json({ message: 'Error creating player', error: error.message });
  }
};

const getAllPlayers = async (req, res) => {
  try {
    const players = await Player.findAll();
    res.status(200).json(players);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching players', error: error.message });
  }
};

const searchPlayers = async (req, res) => {
  try {
    const { query } = req.query;
    const players = await Player.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { birthplace: { [Op.like]: `%${query}%` } },
          { career: { [Op.like]: `%${query}%` } },
        ],
      },
    });
    res.status(200).json(players);
  } catch (error) {
    res.status(500).json({ message: 'Error searching players', error: error.message });
  }
};

const getPlayerById = async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.status(200).json(player);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching player', error: error.message });
  }
};

const updatePlayer = async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    await player.update(req.body);
    res.status(200).json({ message: 'Player updated successfully', player });
  } catch (error) {
    res.status(400).json({ message: 'Error updating player', error: error.message });
  }
};

const deletePlayer = async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    await player.destroy();
    res.status(200).json({ message: 'Player deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting player', error: error.message });
  }
};

module.exports = { createPlayer, getAllPlayers, searchPlayers, getPlayerById, updatePlayer, deletePlayer };
