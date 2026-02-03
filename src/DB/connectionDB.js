import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("nodeTesting", "sa", "YourPassword", {
    host: "127.0.0.1",
    port: 1433,
    dialect: "mssql",
    dialectOptions: {
        options: {
            encrypt: true,
            trustServerCertificate: true,
        },
    },
});
export const checkConnectonAndSync = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: false, force: false });
        console.log("Connection has been established and Synced successfully.");
    } catch (error) {
        console.error("Unable to connect to the database:", error);
    }
};
