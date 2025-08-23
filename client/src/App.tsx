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
import 'antd/dist/reset.css';
import AdminLayout from "./components/layout/AdminLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";
import AdminHome from "./pages/admin/AdminHome";
import { ClientsPage } from "./pages/admin/Clients";
import { FinancesPage } from "./pages/admin/Finance";
import { HebergementsPage } from "./pages/admin/Hebergements";
import Destinations from "./pages/admin/Destinations";
import QuickStats from "./pages/admin/sections/QuickStats";
import { TransportPage } from "./pages/admin/Transport";


function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      <Route path="/admin" element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminHome />} />
          <Route path="destinations" element={<Destinations />} />
          <Route path="experiences" element={<div>Experiences</div>} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="finances" element={<FinancesPage />} />
          <Route path="hostings" element={<HebergementsPage />} />
          <Route path="branding" element={<QuickStats />} />
          <Route path="transports" element={<TransportPage />} />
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