import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestTestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  testEnvironment: "node",
};

export default createJestTestConfig(config);
