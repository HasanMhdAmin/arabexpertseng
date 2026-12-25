import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbfb] text-[#2c3e50] overflow-x-hidden">
      <Navbar transparentOnTop={true} />
      <main id="main-content" className="flex-grow overflow-x-hidden">
        {children}
      </main>
      <Footer />
    </div>
  );
};
