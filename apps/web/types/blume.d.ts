// The site data Blume generates at build time, which it ships no types for.
declare module "blume:data" {
  import type { getBlumeCollection } from "blume/runtime";

  const data: Parameters<typeof getBlumeCollection>[0];
  export default data;
}
