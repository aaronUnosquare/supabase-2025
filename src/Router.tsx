import { createBrowserRouter, RouterProvider } from "react-router";
import App from "./App";
import Signup from "./components/Signup";
import SignIn from "./components/SignIn";
import Dashboard from "./components/Dashboard";
import AuthContextProvider from "./components/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/signin",
    element: <SignIn />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
]);

function Router() {
  return (
    <AuthContextProvider>
      <RouterProvider router={routes} />
    </AuthContextProvider>
  );
}

export default Router;
