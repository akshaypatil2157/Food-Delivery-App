import { createBrowserRouter } from "react-router";
import { LoginScreen } from "./screens/LoginScreen.jsx";
import { RestaurantListScreen } from "./screens/RestaurantListScreen.jsx";
import { RestaurantDetailScreen } from "./screens/RestaurantDetailScreen.jsx";
import { CartScreen } from "./screens/CartScreen.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginScreen,
  },
  {
    path: "/restaurants",
    Component: RestaurantListScreen,
  },
  {
    path: "/restaurant/:id",
    Component: RestaurantDetailScreen,
  },
  {
    path: "/cart",
    Component: CartScreen,
  },
]);