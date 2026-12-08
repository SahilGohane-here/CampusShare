import { BrowserRouter } from 'react-router-dom';
import { NotificationProvider } from './contexts/NotificationContext';
import ToastContainer from './components/ui/ToastContainer';
import AppRoutes from './routes/AppRoutes';

/**
 * Root application component wrapping router and global UI providers.
 */
export default function App() {
  return (
    <BrowserRouter>
      <NotificationProvider>
        <AppRoutes />
        <ToastContainer />
      </NotificationProvider>
    </BrowserRouter>
  );
}
