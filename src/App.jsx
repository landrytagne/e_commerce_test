import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/ui/Layout";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import Product from "./pages/Product";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      {
        path: "/Home",
        element: <Home />,
      },
      {
        path: "/Product",
        element: <Product />,
      },
      {
        path: "/Checkout",
        element: <Checkout />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
