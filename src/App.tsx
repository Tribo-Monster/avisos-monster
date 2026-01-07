import { useState } from 'react';
import { AvisoForm } from './components/AvisoForm';
import { AvisosList } from './components/AvisosList';
import { Auth } from './components/Auth';
import { Header } from './components/Header';
import { useAuth } from './contexts/AuthContext';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const { user, loading } = useAuth();

  const handleAvisoCreated = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#aa5cf8]"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Header />
        <div className="space-y-8">
          <AvisoForm onAvisoCreated={handleAvisoCreated} />
          <div key={refreshKey}>
            <AvisosList />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
