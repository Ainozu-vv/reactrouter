import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import OrderDetails from "./components/OrderDetails";
import Admin from "./components/Admin";
import AdminUsers from "./components/AdminUsers";
import AdminSettings from "./components/AdminSettings";
import NotFound from "./components/NotFound";
import FeedbackForm from "./components/FeedbackForm";
import ThankYou from "./components/ThankYou";
function App() {
  return (
    <Router>
      <nav>
        {/*Beépített Link comppal nincs reload*/}
        <Link to="/"> Home</Link> |<Link to="/about"> About</Link> |
        <Link to="/contact"> Contact</Link> |
        <Link to="/order/123/user/456"> Order</Link>
        <Link to="/admin/users"> Admin Users</Link> |
        <Link to="/admin/settings"> Admin Settings</Link> |
        <Link to="/feedback"> Feedback</Link>
      </nav>

      <Routes>
        {/* Alap útvonalak */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Dinamikus útvonalak, egy vagy több paraméterrel*/}

        <Route path="/order/:orderId/user/:userId" element={<OrderDetails />} />

        {/* Védett útvonalak, pl. csak adminoknak */}
        
        <Route path="/admin" element={<Admin />}> {/* /admin, itt van védelem */}
          <Route path="users" element={<AdminUsers />} /> {/* /admin/users */}
          <Route path="settings" element={<AdminSettings />} /> {/* /admin/settings */}
        </Route>

        {/*Programozott navigáció */}

        <Route path="/feedback" element={<FeedbackForm />} />
        <Route path="/thankyou" element={<ThankYou />} />

        {/* Nem létező útvonalak kezelése - 404 */}
        <Route path="*" element={<NotFound/>} />

      </Routes>
    </Router>
  );
}

export default App;
