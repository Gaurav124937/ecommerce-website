import { Routes, Route } from "react-router";
import { HomePage } from "./pages/jsx/HomePage";
import { CheckoutPage } from "./pages/jsx/CheckoutPage";
import { OrdersPage } from "./pages/jsx/OrdersPage";
import { TrackingPage } from "./pages/jsx/TrackingPage";
import "./App.css";

function App() {
  return (
    <Routes>
      {/* shortcut for path='/' is index */}
      {/*<Route path="/" element={<HomePage />}></Route>*/}
      <Route index element={<HomePage />} />
      <Route path = "checkout" element={<CheckoutPage />} />
      <Route path = "orders" element={<OrdersPage />} />
      <Route path = "tracking" element={<TrackingPage />} />
    </Routes>
  );
}

export default App;
