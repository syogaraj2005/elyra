import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Home } from '../pages/Home/Home';
import { Products } from '../pages/Products/Products';
import { TrendingProducts } from '../pages/TrendingProducts/TrendingProducts';
import { Testimonials } from '../pages/Testimonials/Testimonials';

const About = lazy(() =>
  import('../pages/About/About').then((module) => ({ default: module.About }))
);
const Contact = lazy(() =>
  import('../pages/Contact/Contact').then((module) => ({ default: module.Contact }))
);
const DressDetail = lazy(() =>
  import('../pages/DressDetail/DressDetail').then((module) => ({ default: module.DressDetail }))
);
const Policy = lazy(() =>
  import('../pages/Policy/Policy').then((module) => ({ default: module.Policy }))
);
const NotFound = lazy(() =>
  import('../pages/NotFound/NotFound').then((module) => ({ default: module.NotFound }))
);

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
