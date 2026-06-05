import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import './index.css';

import Home        from './pages/Home';
import Colecciones from './pages/Colecciones';
import Hombre      from './pages/Hombre';
import Mujer       from './pages/Mujer';
import Accesorios  from './pages/Accesorios';
import AboutPage   from './pages/AboutPage';

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route index             element={<Home />}        />
          <Route path="colecciones" element={<Colecciones />} />
          <Route path="hombre"      element={<Hombre />}     />
          <Route path="mujer"       element={<Mujer />}      />
          <Route path="accesorios"  element={<Accesorios />} />
          <Route path="about"       element={<AboutPage />}  />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </BrowserRouter>
  );
}
