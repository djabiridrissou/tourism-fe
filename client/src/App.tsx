import { BrowserRouter as Router, Routes, Route, useNavigate, Link, Navigate } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Map from "@/pages/Map";
import Reviews from "@/pages/Reviews";
import About from "@/pages/About";
import Profile from "@/pages/Profile";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Login from "./pages/Login";
import { DivideCircle } from "lucide-react";
import 'antd/dist/reset.css';
import { useState } from "react";
import AdminLayout from "./components/layout/AdminLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Destinations from "./pages/admin/Destinations";



function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      <Route path="/admin" element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="dashboard" element={<div>Dashboard Content</div>} />
          <Route path="destinations" element={<Destinations />} />
          <Route path="experiences" element={<div>Experiences</div>} />
        </Route>
      </Route>

      <Route path="/map" element={<Map />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/about" element={<About />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>

      <div className="flex flex-col min-h-screen">
        <main className="flex-grow">
          <AppRouter />
        </main>
      </div>
      <Toaster />

    </QueryClientProvider>
  );
}

export default App;