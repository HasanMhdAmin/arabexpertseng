import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';
import { NebrasSkoutiPage } from './pages/NebrasSkoutiPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/nebras-skouti" element={<NebrasSkoutiPage />} />
          {/* Legacy or alternate links support */}
          <Route path="/dr-nebras-skouti" element={<Navigate to="/nebras-skouti" replace />} />
          <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
