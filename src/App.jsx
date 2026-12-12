import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import { EnquiryProvider } from "./context/EnquiryContext.jsx";
import HomePage from "./pages/HomePage.jsx";

// The admin page loads only when someone visits /admin.
const AdminPage = lazy(() => import("./pages/AdminPage.jsx"));

export default function App() {
  return (
    <EnquiryProvider>
      <Suspense fallback={<p style={{ padding: 40 }}>Loading…</p>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Suspense>
    </EnquiryProvider>
  );
}
