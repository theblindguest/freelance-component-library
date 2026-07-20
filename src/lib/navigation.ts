/**
 * navigation.ts — assembles the site navigation the Header consumes.
 *
 * Nav items are declared in config/site.ts. A top-level item becomes a dropdown
 * in one of two ways:
 *   • static  — give it a `children: [...]` array right in the config.
 *   • dynamic — give it `childrenSource: "<key>"` and register a resolver in
 *               `childSources` below (e.g. "services" lists every service).
 *
 * The Base layout just calls getNav() — it has no per-item knowledge, so adding
 * a new dropdown never touches the layout.
 */
import { site } from "../config/site";
import { getServices } from "./content";

/** A resolved nav item, exactly as the Header renders it. */
export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  children?: NavItem[];
}

/**
 * Named resolvers that build a dropdown's children from live data. Add an entry
 * here, then reference its key via `childrenSource` on a nav item in site.ts.
 */
const childSources = {
  services: async (): Promise<NavItem[]> =>
    (await getServices()).map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
    })),
} satisfies Record<string, () => Promise<NavItem[]>>;

/** A nav item as authored in config/site.ts. */
export interface NavConfigItem extends NavItem {
  /** Fill `children` from a resolver registered in `childSources`. */
  childrenSource?: keyof typeof childSources;
}

/** Resolve the configured nav into the final tree the Header expects. */
export async function getNav(): Promise<NavItem[]> {
  return Promise.all(
    site.nav.map(async ({ childrenSource, ...item }): Promise<NavItem> => {
      if (item.children?.length) return item; // static dropdown
      if (childrenSource) {
        return { ...item, children: await childSources[childrenSource]() };
      }
      return item; // plain link
    }),
  );
}
