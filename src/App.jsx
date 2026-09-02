import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import HallMap from "./pages/HallMap";
import Reservation from "./pages/Reservation";
import Confirm from "./pages/Confirm";
import Complete from "./pages/Complete";

import Admin from "./pages/Admin";
import ReservationList from "./pages/ReservationList";
import SeatManagement from "./pages/SeatManagement";
import Reception from "./pages/Reception";

import AdminRoute from "./pages/AdminRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            お客様側
        ========================= */}

        <Route path="/" element={<Home />} />

        <Route
          path="/hall"
          element={<HallMap />}
        />

        <Route
          path="/reservation"
          element={<Reservation />}
        />

        <Route
          path="/confirm"
          element={<Confirm />}
        />

        <Route
          path="/complete"
          element={<Complete />}
        />

        {/* =========================
            管理者ログイン
            ※ここはログイン前でもアクセス可能
        ========================= */}

        <Route
          path="/admin"
          element={<Admin />}
        />

        {/* =========================
            管理者専用ページ
        ========================= */}

        <Route
          path="/admin/reservations"
          element={
            <AdminRoute>
              <ReservationList />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/seats"
          element={
            <AdminRoute>
              <SeatManagement />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/reception"
          element={
            <AdminRoute>
              <Reception />
            </AdminRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;