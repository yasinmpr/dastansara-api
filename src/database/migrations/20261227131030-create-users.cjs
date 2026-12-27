"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable(
            "users",
            {
                id: { type: "BINARY(16)", allowNull: false, primaryKey: true },
                mobile: { type: Sequelize.STRING(16), allowNull: false },
                mobile_verified_at: { type: Sequelize.DATE, allowNull: false },
                email: { type: Sequelize.STRING(255), allowNull: true },
                email_verified_at: { type: Sequelize.DATE, allowNull: true },
                username: { type: Sequelize.STRING(30), allowNull: false },
                password_hash: {
                    type: Sequelize.STRING(255),
                    allowNull: false,
                },
                first_name: { type: Sequelize.STRING(100), allowNull: true },
                last_name: { type: Sequelize.STRING(100), allowNull: true },
                role: {
                    type: Sequelize.ENUM("customer", "admin"),
                    allowNull: false,
                    defaultValue: "customer",
                },
                deleted_at: { type: Sequelize.DATE, allowNull: true },
                created_at: { type: Sequelize.DATE, allowNull: false },
                updated_at: { type: Sequelize.DATE, allowNull: false },
            },
            {
                engine: "InnoDB",
                charset: "utf8mb4",
                collate: "utf8mb4_0900_ai_ci",
            },
        );

        await queryInterface.addIndex("users", ["mobile"], {
            unique: true,
            name: "uq_users_mobile",
        });
        await queryInterface.addIndex("users", ["email"], {
            unique: true,
            name: "uq_users_email",
        });
        await queryInterface.addIndex("users", ["username"], {
            unique: true,
            name: "uq_users_username",
        });

        // CHECK پیچیده رو نمی‌شه با API ساخت، پس SQL خام
        await queryInterface.sequelize.query(
            "ALTER TABLE users ADD CONSTRAINT ck_users_email_verified " +
                "CHECK ((email IS NULL) = (email_verified_at IS NULL))",
        );
    },

    async down(queryInterface) {
        await queryInterface.dropTable("users");
    },
};
