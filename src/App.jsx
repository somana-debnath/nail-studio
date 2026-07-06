import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ShopAll from './pages/ShopAll';
import GelPolish from './pages/GelPolish';
import BeginnerGuide from './pages/BeginnerGuide';
import ProductDetail from './pages/ProductDetail';
import SearchResults from './pages/SearchResults';
import CartPage from './pages/Cart';
import CheckoutDetails from './pages/CheckoutDetails';
import CheckoutPayment from './pages/CheckoutPayment';
import CheckoutConfirmation from './pages/CheckoutConfirmation';
import Survey from './pages/Survey';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<ShopAll />} />
          <Route path="/gel-polish" element={<GelPolish />} />
          <Route path="/beginner-guide" element={<BeginnerGuide />} />
          <Route path="/product/:kind/:id" element={<ProductDetail />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout/details" element={<CheckoutDetails />} />
          <Route path="/checkout/payment" element={<CheckoutPayment />} />
          <Route path="/checkout/confirmation" element={<CheckoutConfirmation />} />
          <Route path="/survey" element={<Survey />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
