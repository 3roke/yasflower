export type DataSourceMode = "mock" | "empty" | "api";

const rawSource = process.env.NEXT_PUBLIC_DATA_SOURCE;

export const envConfig = {
  dataSource: (rawSource === "empty" || rawSource === "api"
    ? rawSource
    : "mock") as DataSourceMode,
} as const;
