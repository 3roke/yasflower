"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiNotConfiguredError = void 0;
exports.getRepositories = getRepositories;
const env_1 = require("@/config/env");
const api_repository_1 = require("./repositories/api-repository");
const empty_repository_1 = require("./repositories/empty-repository");
const mock_repository_1 = require("./repositories/mock-repository");
const cache = new Map();
function getRepositories(mode = env_1.envConfig.dataSource) {
    const existing = cache.get(mode);
    if (existing)
        return existing;
    const instance = mode === "empty"
        ? (0, empty_repository_1.createEmptyRepositories)()
        : mode === "api"
            ? (0, api_repository_1.createApiRepositories)()
            : (0, mock_repository_1.createMockRepositories)();
    cache.set(mode, instance);
    return instance;
}
var api_repository_2 = require("./repositories/api-repository");
Object.defineProperty(exports, "ApiNotConfiguredError", { enumerable: true, get: function () { return api_repository_2.ApiNotConfiguredError; } });
