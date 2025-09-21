import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { useLocalStorage } from './hooks/useLocalStorage';
import Layout from './components/layout/Layout';
import Header from './components/header/Header';
import BalanceInicial from './components/balance/BalanceInicial';
import FlujoBalance from './components/balance/FlujoBalance';
import EventoForm from './components/form/EventoForm';

const AppContent: React.FC = () => {
  useLocalStorage();

  return (
    <Layout>
      <Header />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <BalanceInicial />
          <FlujoBalance />
        </div>
        
        <div className="lg:col-span-1">
          <EventoForm />
        </div>
      </div>
    </Layout>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;