import { Route, Routes } from "react-router-dom";

import { ROUTES } from "./routePaths";

import MainLayout from "../layouts/MainLayout";

// Pages
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import NotFoundPage from "../pages/NotFoundPage";
import OrdersPage from "../pages/OrderPage";
import RegisterPage from "../pages/RegisterPage";
import ShopPage from "../pages/ShopPage";
import WishlistPage from "../pages/WishlistPage";
import ProfilePage from "../pages/ProfilePage";
import CheckOutPage from "../pages/CheckOutPage";
import CartPage from "../pages/CartPage";
import FaqPage from "../pages/FaqPage";
import ContactPage from "../pages/ContactPage";
import ReturnsPage from "../pages/ReturnsPage";
import ShippingPage from "../pages/ShippingPage";

/**
 * NexCart Application Router
 *
 * Responsibilities:
 * - Register application routes.
 * - Apply shared layouts.
 * - Centralize route definitions.
 *
 * Authentication is intentionally NOT enforced yet.
 */

const AppRoutes = () => {
  return (
    <Routes>
      {/* Storefront Layout */}
      <Route element={<MainLayout />}>
        {/* Main Storefront */}
        <Route path={ROUTES.HOME} element={<HomePage />} />

        {/* Shopping */}
        <Route path={ROUTES.SHOP} element={<ShopPage />} />
        <Route path={ROUTES.ACCOUNT.CART} element={<CartPage />} />
        <Route path={ROUTES.ACCOUNT.WISHLIST} element={<WishlistPage />} />

        {/* Customer Account */}
        <Route path={ROUTES.ACCOUNT.ORDERS} element={<OrdersPage />} />
        <Route path={ROUTES.ACCOUNT.PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.ACCOUNT.CHECKOUT} element={<CheckOutPage />} />

        {/* Information Pages */}
        <Route path={ROUTES.INFO.CONTACT} element={<ContactPage />} />
        <Route path={ROUTES.INFO.FAQ} element={<FaqPage />} />
        <Route path={ROUTES.INFO.RETURNS} element={<ReturnsPage />} />
        <Route path={ROUTES.INFO.SHIPPING} element={<ShippingPage />} />
      </Route>

      {/* Authentication Pages - Without MainLayout */}
      <Route path={ROUTES.AUTH.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.AUTH.REGISTER} element={<RegisterPage />} />
      <Route
        path={ROUTES.AUTH.FORGOT_PASSWORD}
        element={<ForgotPasswordPage />}
      />

      {/* Fallback */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
