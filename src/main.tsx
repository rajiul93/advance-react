import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import About from "./pages/public/about/About.tsx";
import Login from "./pages/public/login/Login.tsx";
import Register from "./pages/public/register/Register.tsx";
import ConcertsHome from "./pages/concerts/ConcertsHome.tsx";
import City from "./pages/concerts/City.tsx";
import Trending from "./pages/concerts/Trending.tsx";
import AuthLayout from "./layouts/AuthLayout.tsx";
import PublicLayout from "./layouts/PublicLayout.tsx";
import ConcertsLayout from "./layouts/ConcertsLayout.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      {/* ═══════════════════════════════════════
          📌 PUBLIC ROUTES (PublicLayout সহ)
          - Header & Footer থাকবে
      ═══════════════════════════════════════ */}
      <Route element={<PublicLayout />}>
        <Route index element={<App />} />
        <Route path="about" element={<About />} />
      </Route>

      {/* ═══════════════════════════════════════
          📌 AUTH ROUTES (AuthLayout সহ)
          - Login/Register pages
          - পরে protected করতে পারবেন
      ═══════════════════════════════════════ */}
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {/* ═══════════════════════════════════════
          📌 CONCERTS ROUTES (ConcertsLayout সহ)
          - আলাদা header/footer
      ═══════════════════════════════════════ */}
      <Route path="concerts" element={<ConcertsLayout />}>
        <Route index element={<ConcertsHome />} />
        <Route path=":city" element={<City />} />
        <Route path="trending" element={<Trending />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
