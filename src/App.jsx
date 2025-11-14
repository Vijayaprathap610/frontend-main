import React from "react";
import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext.jsx";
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
import ProtectedRoute from "./route/ProtectedRoute.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <AuthProvider>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="flex-grow-1">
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

            <Route
              path="/hotels"
              element={
                <ProtectedRoute>
                  <Hotels />
                </ProtectedRoute>
              }
            />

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
              path="/payment/:id"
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
        </main>

        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
