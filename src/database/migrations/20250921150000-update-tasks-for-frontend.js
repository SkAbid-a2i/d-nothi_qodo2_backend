'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Remove old columns that are no longer needed
    await queryInterface.removeColumn('tasks', 'dateTime');
    await queryInterface.removeColumn('tasks', 'sourceId');
    await queryInterface.removeColumn('tasks', 'categoryId');
    await queryInterface.removeColumn('tasks', 'serviceId');
    await queryInterface.removeColumn('tasks', 'userInfo');
    await queryInterface.removeColumn('tasks', 'officeNameId');
    await queryInterface.removeColumn('tasks', 'comment');

    // Add new columns that match frontend expectations
    await queryInterface.addColumn('tasks', 'category', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'General'
    });

    await queryInterface.addColumn('tasks', 'service', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'General'
    });

    await queryInterface.addColumn('tasks', 'assignedTo', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'Unassigned'
    });

    // Change priority column to use new enum values
    await queryInterface.changeColumn('tasks', 'priority', {
      type: Sequelize.ENUM('low', 'medium', 'high', 'urgent'),
      defaultValue: 'medium'
    });

    // Ensure title column doesn't have a default value that might conflict
    await queryInterface.changeColumn('tasks', 'title', {
      type: Sequelize.STRING,
      allowNull: false
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Add back old columns
    await queryInterface.addColumn('tasks', 'dateTime', {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    });

    await queryInterface.addColumn('tasks', 'sourceId', {
      type: Sequelize.INTEGER,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'categoryId', {
      type: Sequelize.INTEGER,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'serviceId', {
      type: Sequelize.INTEGER,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'userInfo', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'officeNameId', {
      type: Sequelize.INTEGER,
      allowNull: true
    });

    await queryInterface.addColumn('tasks', 'comment', {
      type: Sequelize.TEXT,
      allowNull: true
    });

    // Remove new columns
    await queryInterface.removeColumn('tasks', 'category');
    await queryInterface.removeColumn('tasks', 'service');
    await queryInterface.removeColumn('tasks', 'assignedTo');

    // Revert priority column
    await queryInterface.changeColumn('tasks', 'priority', {
      type: Sequelize.STRING,
      allowNull: true
    });

    // Add back default value for title
    await queryInterface.changeColumn('tasks', 'title', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'Untitled Task'
    });
  }
};