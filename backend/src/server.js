const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const sequelize = require('./config/db');
// Import models to ensure they are registered with Sequelize
require('./models/User');
require('./models/Task');
require('./models/StudySession');
require('./models/Reward');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const studyRoutes = require('./routes/studyRoutes');
const rewardRoutes = require('./routes/rewardRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/study', studyRoutes);
app.use('/api/rewards', rewardRoutes);
app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
  res.send('TaskMaster Academic Hub API is running...');
});

const PORT = process.env.PORT || 5001;

// Sync database and start server
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');
    
    // In development, you might want to use { alter: true } or { force: false }
    // Be careful with { force: true } as it drops tables
    await sequelize.sync({ alter: true });
    console.log('Database models synced.');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

startServer();
