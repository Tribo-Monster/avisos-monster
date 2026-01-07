import { LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Header() {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <img
          src="https://dlzpblyjxiqfa.cloudfront.net/1759562419/companies/g92byr2f0zbserk85wip1yzoo"
          alt="Logo"
          className="h-16"
        />
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Sair</span>
        </button>
      </div>
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Gerenciador de Avisos
        </h1>
        <p className="text-gray-600">
          Crie e envie avisos com texto ou mídia
        </p>
        {user?.email && (
          <p className="text-sm text-gray-500 mt-2">
            Logado como: {user.email}
          </p>
        )}
      </div>
    </div>
  );
}
