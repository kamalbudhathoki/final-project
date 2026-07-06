import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { OfflineProvider } from './context/OfflineContext';
import { DataProvider } from './context/DataContext';
import AppRouter from './router/AppRouter';

export default function App() {
  return (
    <BrowserRouter>
      <OfflineProvider>
        <AuthProvider>
          <DataProvider>
            <AppRouter />
            <Toaster 
              position="top-right" 
              toastOptions={{ 
                style: { 
                  background: 'var(--bg-card)', 
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  fontSize: '14px',
                  borderRadius: 'var(--radius-md)'
                } 
              }} 
            />
          </DataProvider>
        </AuthProvider>
      </OfflineProvider>
    </BrowserRouter>
  );
}
