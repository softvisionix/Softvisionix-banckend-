"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const lead_route_1 = require("../modules/lead/lead.route");
const project_route_1 = require("../modules/project/project.route");
const order_route_1 = require("../modules/order/order.route");
const router = express_1.default.Router();
router.use('/projects', project_route_1.ProjectRoutes);
router.use('/leads', lead_route_1.LeadRoutes);
router.use('/', order_route_1.OrderRoutes);
exports.default = router;
