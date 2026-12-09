import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Home } from '../pages/Home/Home';
import { About } from '../pages/About/About';
import { Products } from '../pages/Products/Products';
import { TrendingProducts } from '../pages/TrendingProducts/TrendingProducts';
import { Testimonials } from '../pages/Testimonials/Testimonials';
import { Contact } from '../pages/Contact/Contact';
import { DressDetail } from '../pages/DressDetail/DressDetail';
import { Policy } from '../pages/Policy/Policy';
import { NotFound } from '../pages/NotFound/NotFound';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/trending" element={<TrendingProducts />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/services" element={<Navigate to="/products" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dress/:slug" element={<DressDetail />} />
        <Route path="/policy/:slug" element={<Policy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
