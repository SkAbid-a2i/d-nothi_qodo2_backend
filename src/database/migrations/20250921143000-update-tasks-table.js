'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Add new columns to tasks table
    await queryInterface.addColumn('tasks', 'title', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'Untitled Task'
    });

    await queryInterface.addColumn('tasks', 'dateTime', {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    });

    await queryInterface.addColumn('tasks', 'sourceId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'dropdowns',
        key: 'id'
      }
    });

    await queryInterface.addColumn('tasks', 'categoryId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'dropdowns',
        key: 'id'
      }
    });

    await queryInterface.addColumn('tasks', 'serviceId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'dropdowns',
        key: 'id'
      }
    });

    await queryInterface.addColumn('tasks', 'userInfo', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'officeNameId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'dropdowns',
        key: 'id'
      }
    });

    await queryInterface.addColumn('tasks', 'comment', {
      type: Sequelize.TEXT,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'assignedToId', {
      type: Sequelize.INTEGER,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'assignedById', {
      type: Sequelize.INTEGER,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'completedAt', {
      type: Sequelize.DATE,
      allowNull: true
    });

    // Change status column to use new enum values
    await queryInterface.changeColumn('tasks', 'status', {
      type: Sequelize.ENUM('pending', 'in-progress', 'completed', 'cancelled'),
      defaultValue: 'pending'
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Remove new columns
    await queryInterface.removeColumn('tasks', 'title');
    await queryInterface.removeColumn('tasks', 'dateTime');
    await queryInterface.removeColumn('tasks', 'sourceId');
    await queryInterface.removeColumn('tasks', 'categoryId');
    await queryInterface.removeColumn('tasks', 'serviceId');
    await queryInterface.removeColumn('tasks', 'userInfo');
    await queryInterface.removeColumn('tasks', 'officeNameId');
    await queryInterface.removeColumn('tasks', 'comment');
    await queryInterface.removeColumn('tasks', 'assignedToId');
    await queryInterface.removeColumn('tasks', 'assignedById');
    await queryInterface.removeColumn('tasks', 'completedAt');

    // Revert status column
    await queryInterface.changeColumn('tasks', 'status', {
      type: Sequelize.ENUM('Pending', 'Done'),
      defaultValue: 'Pending'
    });
  }
};