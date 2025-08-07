import React, { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Profile from './components/Profile';

// Lazy load all route-based components
const Dashboard = lazy(() => import('./pages/Dashboard'));
const ProductCatalog = lazy(() => import('./pages/ProductCatalog'));

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);


  const LoadingFallback = () => (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
    </div>
  );

  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <div className="flex">
            <Sidebar 
              isCollapsed={isSidebarCollapsed} 
              onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
            />
            <main 
              className={`flex-1 transition-all duration-300 ease-in-out ${
                isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
              }`}
            >
              <div className="p-4 lg:p-8">
                <div className="absolute top-4 right-4 z-10">
                  <Profile />
                </div>
                
                <Suspense fallback={<LoadingFallback />}>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/products" element={<ProductCatalog />} />
                  </Routes>
                </Suspense>
              </div>
            </main>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
