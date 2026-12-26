"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envConfig = void 0;
const rawSource = process.env.NEXT_PUBLIC_DATA_SOURCE;
exports.envConfig = {
    dataSource: (rawSource === "empty" || rawSource === "api"
        ? rawSource
        : "mock"),
};
