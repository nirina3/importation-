import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Plus, 
  Settings, 
  Users,
  TrendingUp,
  Calculator
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/quotes', icon: FileText, label: 'Devis' },
    { path: '/quotes/new', icon: Plus, label: 'Nouveau Devis' },
    { path: '/cost-calculation', icon: Calculator, label: 'Calcul des coûts' },
    { path: '/analytics', icon: TrendingUp, label: 'Analyses' },
    { path: '/clients', icon: Users, label: 'Clients' },
    { path: '/settings', icon: Settings, label: 'Paramètres' },
  ];

  return (
    <div className="bg-white h-full shadow-lg border-r border-gray-200">
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-800">Gestion Devis</h1>
        <p className="text-sm text-gray-500">Importation</p>
      </div>
      
      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                isActive
                  ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;