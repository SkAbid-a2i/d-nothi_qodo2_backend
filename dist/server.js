"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const connection_1 = require("./database/connection");
const auth_1 = __importDefault(require("./routes/auth"));
const users_1 = __importDefault(require("./routes/users"));
const tasks_1 = __importDefault(require("./routes/tasks"));
const leaves_1 = __importDefault(require("./routes/leaves"));
const dropdowns_1 = __importDefault(require("./routes/dropdowns"));
const admin_1 = __importDefault(require("./routes/admin"));
const reports_1 = __importDefault(require("./routes/reports"));
const files_1 = __importDefault(require("./routes/files"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '50mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '50mb' }));
connection_1.sequelize
    .authenticate()
    .then(() => {
    console.log('Database connection has been established successfully.');
})
    .catch((err) => {
    console.error('Unable to connect to the database:', err);
});
app.use('/api/auth', auth_1.default);
app.use('/api/users', users_1.default);
app.use('/api/tasks', tasks_1.default);
app.use('/api/leaves', leaves_1.default);
app.use('/api/dropdowns', dropdowns_1.default);
app.use('/api/admin', admin_1.default);
app.use('/api/reports', reports_1.default);
app.use('/api/files', files_1.default);
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'D-Nothi backend is running' });
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
exports.default = app;
//# sourceMappingURL=server.js.map