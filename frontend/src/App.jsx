import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';

import EmployesList from './pages/Employes/List';
import EmployesForm from './pages/Employes/Form';
import EmployesView from './pages/Employes/View';

import ExternesList from './pages/Externes/List';
import ExternesForm from './pages/Externes/Form';
import ExternesView from './pages/Externes/View';

import AppuiList from './pages/Appui/List';
import AppuiForm from './pages/Appui/Form';
import AppuiView from './pages/Appui/View';

import FermesList from './pages/Fermes/List';
import FermesForm from './pages/Fermes/Form';
import FermesView from './pages/Fermes/View';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Set text direction based on language
    document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Employés Permanents Routes */}
          <Route path="/employes" element={<EmployesList />} />
          <Route path="/employes/create" element={<EmployesForm />} />
          <Route path="/employes/edit/:id" element={<EmployesForm />} />
          <Route path="/employes/view/:id" element={<EmployesView />} />

          <Route path="/externes" element={<ExternesList />} />
          <Route path="/externes/create" element={<ExternesForm />} />
          <Route path="/externes/edit/:id" element={<ExternesForm />} />
          <Route path="/externes/view/:id" element={<ExternesView />} />

          <Route path="/appui" element={<AppuiList />} />
          <Route path="/appui/create" element={<AppuiForm />} />
          <Route path="/appui/edit/:id" element={<AppuiForm />} />
          <Route path="/appui/view/:id" element={<AppuiView />} />

          <Route path="/fermes" element={<FermesList />} />
          <Route path="/fermes/create" element={<FermesForm />} />
          <Route path="/fermes/edit/:id" element={<FermesForm />} />
          <Route path="/fermes/view/:id" element={<FermesView />} />

          {/* Future routes will go here */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
