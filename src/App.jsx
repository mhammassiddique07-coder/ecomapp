import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './components/pages/Home';
import Contact from './components/pages/Contact';
import About from './components/pages/About';
import Faq from './components/pages/Faq.jsx';
import Error404 from './components/pages/Error404.jsx';
import RootLayout from './components/common/RootLayout.jsx';
import ProductApi from './components/pages/ProductApi.jsx';
import ProductDetailApi from './components/pages/ProductDetailApi.jsx'
import Shop from './components/pages/Shop.jsx';
import CategoryPage from './components/pages/CategoryPage.jsx';
import ProductListing from './components/pages/ProductListing.jsx';
import LocalProductDetail from './components/pages/LocalProductDetail.jsx';
import CartPage from './components/pages/CartPage.jsx';
import CheckoutPage from './components/pages/CheckoutPage.jsx';

function App() {
  return (
    <BrowserRouter>
   
      <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/about" element={<About />} />
        <Route path="/product-api" element={<ProductApi />} />
         <Route path="/product-detail/:pid" element={<ProductDetailApi />} />
         <Route path="/cart" element={<CartPage />} />
         <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/product/:pid" element={<LocalProductDetail />} />
        <Route path="/shop/:category" element={<CategoryPage />} />
        <Route
          path="/shop/:category/:subcategory"
          element={<ProductListing />}
        />

        <Route path="*" element={<Error404 />} />
       </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;