"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const connection_1 = require("./connection");
connection_1.sequelize.sync({ alter: true })
    .then(() => {
    console.log('Database synchronized successfully');
})
    .catch((err) => {
    console.error('Error synchronizing database:', err);
});
//# sourceMappingURL=migrate.js.map