export type RouteLocale = "en" | "es";
export type PageType = "home" | "case" | "cv" | "service" | "partnership";
export interface PublicRoute {
  id: string;
  lang: RouteLocale;
  path: string;
  type: PageType;
  published: boolean;
  indexable: boolean;
}
export const routes: PublicRoute[];
export function getRoute(id: string, lang: RouteLocale): PublicRoute;
export function getAlternates(route: PublicRoute, inventory?: PublicRoute[]): { lang: string; href: string }[];
export function getTranslation(route: PublicRoute, lang: RouteLocale): PublicRoute | undefined;
export function getContactService(path: string): string | undefined;
