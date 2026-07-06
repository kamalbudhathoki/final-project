import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../components/layout/MainLayout';

// Pages
import LoginPage from '../pages/auth/LoginPage';
import Dashboard from '../pages/dashboard/Dashboard';
import CustomerList from '../pages/customers/CustomerList';
import CustomerDetail from '../pages/customers/CustomerDetail';
import CustomerForm from '../pages/customers/CustomerForm';
import AccountList from '../pages/accounts/AccountList';
import AccountForm from '../pages/accounts/AccountForm';
import TransactionList from '../pages/transactions/TransactionList';
import TransactionDetail from '../pages/transactions/TransactionDetail';
import LoanList from '../pages/loans/LoanList';
import LoanDetail from '../pages/loans/LoanDetail';
import LoanForm from '../pages/loans/LoanForm';
import ReportsDashboard from '../pages/reports/ReportsDashboard';
import SMSBankingPanel from '../pages/sms-banking/SMSBankingPanel';
import WhatsAppPanel from '../pages/whatsapp/WhatsAppPanel';
import OfflineSyncPage from '../pages/offline-sync/OfflineSyncPage';
import BranchManagement from '../pages/branches/BranchManagement';
import UserManagement from '../pages/settings/UserManagement';
import SystemSettings from '../pages/settings/SystemSettings';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" replace />;
  return <MainLayout>{children ? children : <Outlet />}</MainLayout>;
};

export default function AppRouter() {
  const { currentUser } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Navigate to={currentUser ? "/dashboard" : "/login"} replace />} />
      <Route path="/login" element={currentUser ? <Navigate to="/dashboard" replace /> : <LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/customers" element={<CustomerList />} />
        <Route path="/customers/new" element={<CustomerForm />} />
        <Route path="/customers/:id" element={<CustomerDetail />} />
        <Route path="/customers/:id/edit" element={<CustomerForm />} />

        <Route path="/accounts" element={<AccountList />} />
        <Route path="/accounts/new" element={<AccountForm />} />

        <Route path="/transactions" element={<TransactionList />} />
        <Route path="/transactions/:id" element={<TransactionDetail />} />

        <Route path="/loans" element={<LoanList />} />
        <Route path="/loans/new" element={<LoanForm />} />
        <Route path="/loans/:id" element={<LoanDetail />} />

        <Route path="/reports" element={<ReportsDashboard />} />

        <Route path="/sms-banking" element={<SMSBankingPanel />} />
        <Route path="/whatsapp" element={<WhatsAppPanel />} />
        <Route path="/offline-sync" element={<OfflineSyncPage />} />

        <Route path="/branches" element={<BranchManagement />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/settings" element={<SystemSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
