import { createBrowserRouter } from "react-router";
import LandingPage from "@/pages/LandingPage";
// import ProtectedRoute from "@/components/ProtectedRoute";
import GuestRoute from "@/components/GuestRoute";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";

const router = createBrowserRouter([
  { path: "/*", element: <div>Not Found</div> },
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: (
      <GuestRoute>
        <LoginPage />
      </GuestRoute>
    ),
  },
  {
    path: "/signup",
    element: (
      <GuestRoute>
        <SignupPage />
      </GuestRoute>
    ),
  },
]);

export default router;
