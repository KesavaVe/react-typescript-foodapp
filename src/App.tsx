import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import Loader from "./helpers/Loader";
import Report from "./components/pages/reports/Report";

// Lazy imports
const Login = lazy(() => import("./components/pages/login/Login"));
const Layout = lazy(() => import("./components/pages/dashboard/Layout"));
const Weekmenu = lazy(() => import("./components/pages/weekmenu/Weekmenu"));
const FoodItems = lazy(() => import("./components/pages/fooditems/FoodItems"));
const Orders = lazy(() => import("./components/pages/orders/Orders"));
const Settings = lazy(() => import("./components/pages/settings/settings"));
const Profile = lazy(() => import("./components/pages/profile/Profile"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Layout />} />
          <Route path="/weekmenu" element={<Weekmenu />} />
          <Route path="/fooditems" element={<FoodItems />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/reports" element={<Report />} />


          <Route path="/kesava" element={<h2>Kesava</h2>} />
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;