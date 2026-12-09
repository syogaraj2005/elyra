import { BrowserRouter } from 'react-router-dom';
import { BagDrawer } from './components/common/BagDrawer';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppRoutes } from './routes/AppRoutes';
import './App.css';

export function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppRoutes />
          <BagDrawer />
        </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
