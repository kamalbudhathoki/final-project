import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState({
    customers: [],
    accounts: [],
    transactions: [],
    loans: [],
    branches: [],
    users: [],
    dashboard: null,
    loading: true
  });

  const fetchData = async () => {
    try {
      const [cust, acc, txn, loan, br, usr, dash] = await Promise.all([
        fetch('/api/customers').then(r => r.json()),
        fetch('/api/accounts').then(r => r.json()),
        fetch('/api/transactions').then(r => r.json()),
        fetch('/api/loans').then(r => r.json()),
        fetch('/api/branches').then(r => r.json()),
        fetch('/api/users').then(r => r.json()),
        fetch('/api/dashboard').then(r => r.json())
      ]);
      setData({
        customers: cust,
        accounts: acc,
        transactions: txn,
        loans: loan,
        branches: br,
        users: usr,
        dashboard: dash,
        loading: false
      });
    } catch (e) {
      console.error(e);
      setData(prev => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <DataContext.Provider value={{ ...data, refetch: fetchData }}>
      {children}
    </DataContext.Provider>
  );
};
