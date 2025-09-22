import { sequelize, initModels } from './connection';

// Initialize models
initModels();

// Sync all models with force to recreate tables
sequelize.sync({ force: true })
  .then(() => {
    console.log('Database synchronized successfully');
  })
  .catch((err: any) => {
    console.error('Error synchronizing database:', err);
  });