"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const project_route_1 = require("../modules/project.route");
const router = express_1.default.Router();
router.use('/projects', project_route_1.ProjectRouter);
exports.default = router;
