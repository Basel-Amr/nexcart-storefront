import { Route, Routes } from "react-router-dom";
import { ROUTES } from "./routePaths";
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
// Page components

/**
 * NexCart Application Router
 *
 * Responsibilities:
 * - Register application routes.
 * - Map URLs to their corresponding page components.
 * - Provide a centralized location for future route protection.
 *
 * Authentication is intentionally NOT enforced yet.
 * All routes are currently accessible.
 */

const AppRoutes = () => {
  return (
    <Routes>
      {/* Main Storefront */}
      <Route path={ROUTES.HOME} element={<HomePage />} />
      {/* Authentication  Pages */}
      <Route path={ROUTES.AUTH.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.AUTH.REGISTER} element={<RegisterPage />} />
      <Route
        path={ROUTES.AUTH.FORGOT_PASSWORD}
        element={<ForgotPasswordPage />}
      />
      {/* Shopping */}
      <Route path={ROUTES.SHOP} element={<ShopPage />} />
      {/* Customer Account */}
      <Route path={ROUTES.ACCOUNT.ORDERS} element={<OrdersPage />} />
      <Route path={ROUTES.ACCOUNT.WITHLIST} element={<WishlistPage />} />
      <Route path={ROUTES.ACCOUNT.PROFILE} element={<ProfilePage />} />
      <Route path={ROUTES.ACCOUNT.CHECKOUT} element={<CheckOutPage />} />
      {/* Fallback - must remain the final route */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
