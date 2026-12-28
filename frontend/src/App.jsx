import React from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Settings from "./pages/Settings";

import ProtectedRoute from "./components/ProtectedRoute";
import Leaderboard from "./components/Leaderboard";
import Schedule from "./components/Schedule";
import LiveMatches from "./components/LiveMatches";
import Statistics from "./components/Statistics";
import FanChat from "./components/FanChat";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    )
  },
  {
    path: "/leaderboard",
    element: (
      <ProtectedRoute>
        <Leaderboard />
      </ProtectedRoute>
    )
  },
  {
    path: "/schedule",
    element: (
      <ProtectedRoute>
        <Schedule />
      </ProtectedRoute>
    )
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/signup",
    element: <Signup />
  },
  {
    path: "/settings",
    element: (
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    )
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />
  }, {
    path: "/live-matches",
    element: (
      <ProtectedRoute>
        <LiveMatches />
      </ProtectedRoute>
    )
  }, {
    path: "/statistics",
    element: (
      <ProtectedRoute>
        <Statistics />
      </ProtectedRoute>
    )
  }, {
    path: "/fan-chat",
    element: (
      <ProtectedRoute>
        <FanChat />
      </ProtectedRoute>
    ),
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;