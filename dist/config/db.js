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
exports.isDBConnected = exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
// Track connection status for serverless environments
let isConnected = false;
const connectDB = () => __awaiter(void 0, void 0, void 0, function* () {
    // If we already have a connection, skip
    if (isConnected) {
        return;
    }
    try {
        const mongoUri = process.env.MONGO_URI;
        // Serverless-optimized Mongoose options
        const options = {
            serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds instead of 30
            socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
            maxPoolSize: 10, // Maintain up to 10 socket connections
            bufferCommands: false, // Disable Mongoose buffering to fail fast
        };
        // For production/serverless, use optimized settings
        if (process.env.NODE_ENV === 'production' || process.env.VERCEL) {
            yield mongoose_1.default.connect(mongoUri, options);
            console.log('MongoDB Connected (Serverless Mode) ✅');
        }
        else {
            // For local development, use standard connection
            yield mongoose_1.default.connect(mongoUri);
            console.log('MongoDB Connected ✅');
        }
        isConnected = true;
    }
    catch (error) {
        console.error('MongoDB Connection Error:', error);
        throw error; // Re-throw to handle in calling code
    }
});
exports.connectDB = connectDB;
// Helper to check connection status
const isDBConnected = () => {
    return isConnected;
};
exports.isDBConnected = isDBConnected;
