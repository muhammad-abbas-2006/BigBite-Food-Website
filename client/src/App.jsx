import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./layouts/RootLayout";
import { AuthLayout } from "./layouts/AuthLayout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import RequireAuth from "./components/RequireAuth";
import RequireAdmin from "./components/RequireAdmin";
import AdminProducts from "./pages/AdminProducts";
import SuperAdmin from "./pages/SuperAdmin";
import SuperAdminUsers from "./pages/SuperAdminUsers";
import SuperAdminAdmins from "./pages/SuperAdminAdmins";
import RequireSuperAdmin from "./components/RequireSuperAdmin";


const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },

      {
        element: <RequireAuth />,
        children: [{ path: "products/:id", element: <ProductDetail /> }],
      },

      { path: "cart", element: <Cart /> },

      // ✅ Admin routes
      {
        element: <RequireAdmin />,
        children: [{ path: "admin/products", element: <AdminProducts /> }],
      },

      // ✅ Super Admin routes
      {
        element: <RequireSuperAdmin />,
        children: [
          { path: "superadmin", element: <SuperAdmin /> },
          { path: "superadmin/products", element: <AdminProducts /> },
          { path: "superadmin/users", element: <SuperAdminUsers /> },
          { path: "superadmin/admins", element: <SuperAdminAdmins /> },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
