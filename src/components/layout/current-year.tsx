import { cacheLife } from "next/cache";

/** Server-rendered year, cached so the footer stays prerenderable under Cache Components. */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
