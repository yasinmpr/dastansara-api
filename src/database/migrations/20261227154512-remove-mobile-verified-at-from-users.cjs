"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.removeColumn("users", "mobile_verified_at");
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.addColumn("users", "mobile_verified_at", {
            type: Sequelize.DATE,
            allowNull: false,
        });
    },
};
