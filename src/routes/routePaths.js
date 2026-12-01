/*
 *   NextCart Storefront - Route Constants
 *
 *   Centralized route definitions.
 *
 *   Benefits
 *   -   Avoid duplicated URL strings.
 *   -   Make route changes easier.
 *   -   Keep navigation consistent.
 *   -   Prepare for future protected routes.
 */

export const ROUTES = Object.freeze({
  HOME: "/",
  AUTH: {
    LOGIN: "/login",
    REGISTER: "/register",
    FORGOT_PASSWORD: "/forgot-password",
  },
  SHOP: "/shop",
  ACCOUNT: {
    ORDERS: "/orders",
    WITHLIST: "/wishlist",
    PROFILE: "/profile",
    CHECKOUT: "/checkout",
  },
  NOT_FOUND: "*",
});
