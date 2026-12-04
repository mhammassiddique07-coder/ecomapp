import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './components/pages/Home';
import Contact from './components/pages/Contact';
import About from './components/pages/About';
import Faq from './components/pages/Faq.jsx';
import Error404 from './components/pages/Error404.jsx';
import RootLayout from './components/common/RootLayout.jsx';
import ProductApi from './components/pages/ProductApi.jsx';
import ProductDetailApi from './components/pages/ProductDetailApi.jsx'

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

        <Route path="*" element={<Error404 />} />
       </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;