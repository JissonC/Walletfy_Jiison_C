import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const tema = useSelector((state: RootState) => state.wallet.tema);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      tema === 'dark' 
        ? 'bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-white to-blue-100 text-gray-900'
    }`}>
      <div className="container mx-auto px-4 py-6">
        {children}
      </div>
    </div>
  );
};

export default Layout;