"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// logger middleware
const logger = (req, res, next) => {
    next();
};
exports.default = logger;
