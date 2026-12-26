import { envConfig, type DataSourceMode } from "@/config/env";
import { createApiRepositories } from "./repositories/api-repository";
import { createEmptyRepositories } from "./repositories/empty-repository";
import { createMockRepositories } from "./repositories/mock-repository";
import type { StoreRepositories } from "./repositories/types";

const cache = new Map<DataSourceMode, StoreRepositories>();

export function getRepositories(
  mode: DataSourceMode = envConfig.dataSource,
): StoreRepositories {
  const existing = cache.get(mode);
  if (existing) return existing;

  const instance =
    mode === "empty"
      ? createEmptyRepositories()
      : mode === "api"
        ? createApiRepositories()
        : createMockRepositories();

  cache.set(mode, instance);
  return instance;
}

export { ApiNotConfiguredError } from "./repositories/api-repository";
export type {
  CatalogRepository,
  ContentRepository,
  CustomerRepository,
  OrderRepository,
  ProductQuery,
  ReviewRepository,
  ShippingRepository,
  StoreRepositories,
  WrappingRepository,
} from "./repositories/types";
