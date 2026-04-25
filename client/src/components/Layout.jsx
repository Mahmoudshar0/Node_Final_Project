import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { Toaster } from 'react-hot-toast';

const Layout = () => {
  return (
    <div className="min-h-screen bg-indigo-50 flex flex-col font-sans text-indigo-900">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <Outlet />
      </main>
      <footer className="bg-white border-t border-indigo-100 py-8 text-center text-indigo-400">
        <p className="font-medium">&copy; {new Date().getFullYear()} EduPlatform. All rights reserved.</p>
      </footer>
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '8px',
            background: '#312E81',
            color: '#fff',
          },
        }} 
      />
    </div>
  );
};

export default Layout;
