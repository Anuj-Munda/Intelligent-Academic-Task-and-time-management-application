const sequelize = require('../config/db');
const User = require('../models/User');
const Task = require('../models/Task');
const StudySession = require('../models/StudySession');
const Reward = require('../models/Reward');
const bcrypt = require('bcryptjs');

const seedData = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Database cleared and synced.');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const user = await User.create({
      full_name: 'John Doe',
      email: 'john@example.com',
      password: hashedPassword,
      university: 'State University',
      student_id: 'SU123456',
    });

    await Reward.create({
      user_id: user.id,
      points: 1250,
      streak: 5,
      badges: ['Early Bird', 'Task Crusher'],
    });

    await Task.bulkCreate([
      {
        user_id: user.id,
        title: 'Math Assignment',
        description: 'Complete Chapter 4 exercises',
        subject: 'Mathematics',
        priority: 'High',
        status: 'Active',
        progress: 30,
        due_date: new Date(Date.now() + 86400000 * 2),
      },
      {
        user_id: user.id,
        title: 'History Essay',
        description: 'Write 1000 words on Industrial Revolution',
        subject: 'History',
        priority: 'Medium',
        status: 'Active',
        progress: 10,
        due_date: new Date(Date.now() + 86400000 * 5),
      },
      {
        user_id: user.id,
        title: 'Physics Lab Report',
        description: 'Analyze data from experiment 3',
        subject: 'Physics',
        priority: 'Low',
        status: 'Completed',
        progress: 100,
        due_date: new Date(Date.now() - 86400000),
      },
    ]);

    await StudySession.bulkCreate([
      { user_id: user.id, subject: 'Mathematics', duration: 120, date: new Date().toISOString().split('T')[0] },
      { user_id: user.id, subject: 'History', duration: 60, date: new Date().toISOString().split('T')[0] },
      { user_id: user.id, subject: 'Physics', duration: 90, date: new Date(Date.now() - 86400000).toISOString().split('T')[0] },
    ]);

    console.log('Sample data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
