'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('promocode_activations', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      promocodeId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'promocodes',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('now'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('now'),
      },
    });

    await queryInterface.addConstraint('promocode_activations', {
      fields: ['promocodeId', 'email'],
      type: 'unique',
      name: 'unique_email_per_promocode',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('promocode_activations');
  }
};
