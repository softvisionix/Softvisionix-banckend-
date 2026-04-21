"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureDBConnection = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = __importDefault(require("./routes"));
const db_1 = require("./config/db");
const app = (0, express_1.default)();
// middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/api/v1', routes_1.default);
// test route
app.get('/', (req, res) => {
    res.send('API is running 🚀');
});
// For Vercel serverless deployment, handle database connection per request
// This ensures the connection is ready before handling requests
let dbConnectionPromise = null;
const ensureDBConnection = () => __awaiter(void 0, void 0, void 0, function* () {
    if (!dbConnectionPromise || !(0, db_1.isDBConnected)()) {
        dbConnectionPromise = (0, db_1.connectDB)();
    }
    return dbConnectionPromise;
});
exports.ensureDBConnection = ensureDBConnection;
// Initialize DB connection on import (for local development)
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    (0, db_1.connectDB)().catch(err => console.error('DB connection failed:', err));
}
exports.default = app;
