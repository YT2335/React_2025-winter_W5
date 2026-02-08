import { createHashRouter } from "react-router";
import Home from "./views/font/Home";
import Products from "./views/font/Products";
import SingleProduct from "./views/font/SingleProduct";
import Cart from "./views/font/Cart";
import NotFound from "./views/font/NotFound";
import FrontendLayout from "./layout/FrontendLayout";
import Login from "./views/font/Login";

export const routes = createHashRouter([
  {
    path: "/",
    element: <FrontendLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product",
        element: <Products />,
      },
      {
        path: "product/:id",
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "login",
        element: <Login />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
