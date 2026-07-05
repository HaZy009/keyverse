import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import PC from "./pages/PC/PC";
import PlayStation from "./pages/PlayStation/PlayStation";
import Xbox from "./pages/Xbox/Xbox";
import Nintendo from "./pages/Nintendo/Nintendo";
import Deals from "./pages/Deals/Deals";
import Product from "./pages/Product/Product";
import Cart from "./pages/Cart/Cart";
import CheckoutReview from "./pages/CheckoutReview/CheckoutReview";
import CheckoutInformation from "./pages/CheckoutInformation/CheckoutInformation";
import CheckoutPayment from "./pages/CheckoutPayment/CheckoutPayment";
import Confirmation from "./pages/Confirmation/Confirmation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pc" element={<PC />} />
        <Route path="/playstation" element={<PlayStation />} />
        <Route path="/xbox" element={<Xbox />} />
        <Route path="/nintendo" element={<Nintendo />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout/review" element={<CheckoutReview />} />
        <Route path="/checkout/information" element={<CheckoutInformation />} />
        <Route path="/checkout/payment" element={<CheckoutPayment />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
