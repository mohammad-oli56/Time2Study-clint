import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './router/router.jsx';
import AuthProvider from './contex/AuthProvider.jsx';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { ToastContainer } from 'react-toastify';

AOS.init({
  duration: 800,
  once: true,
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
       <ToastContainer></ToastContainer>
    </AuthProvider>
  </StrictMode>
);
