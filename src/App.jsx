import React, { useContext } from "react";
import { AuthContext } from "./contexts/AuthContext.jsx";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import DashboardBuyer from "./components/DashboardBuyer";
import DashboardSeller from "./components/DashboardSeller";
import FoodItems from "./components/FoodItems";
import OrderHistory from "./components/OrderHistory";
import ManageHotel from "./components/ManageHotel";
import ManageFood from "./components/ManageFood";
import Coupons from "./components/Coupons";
import Notifications from "./components/Notifications";
import Payment from "./components/Payment";
import Profile from "./components/Profile";
import Home from "./components/Home";
import Hotels from "./components/Hotels";
import Login from "./components/Login";
import Register from "./components/Register";

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  const role = user.role?.toLowerCase();
  if (roles && !roles.includes(role)) return <Navigate to="/" replace />;

  return children;
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/dashboard/buyer"
          element={
            <ProtectedRoute roles={["buyer"]}>
              <DashboardBuyer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/seller"
          element={
            <ProtectedRoute roles={["seller"]}>
              <DashboardSeller />
            </ProtectedRoute>
          }
        />

        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:id/foods" element={<FoodItems />} />

        <Route
          path="/orders"
          element={
            <ProtectedRoute roles={["buyer", "seller"]}>
              <OrderHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage/hotel"
          element={
            <ProtectedRoute roles={["seller"]}>
              <ManageHotel />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage/food"
          element={
            <ProtectedRoute roles={["seller"]}>
              <ManageFood />
            </ProtectedRoute>
          }
        />

        <Route
          path="/coupons"
          element={
            <ProtectedRoute roles={["buyer", "seller"]}>
              <Coupons />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute roles={["buyer", "seller"]}>
              <Notifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <ProtectedRoute roles={["buyer"]}>
              <Payment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute roles={["buyer", "seller"]}>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;