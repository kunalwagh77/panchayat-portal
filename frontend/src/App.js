import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Landing';
import Login from './pages/Login';
import RegisterCitizen from './pages/RegisterCitizen';
import RegisterStaff from './pages/RegisterStaff';
import NoticeBoard from './pages/NoticeBoard';

import CitizenDashboard from './pages/citizen/CitizenDashboard';
import CitizenComplaints from './pages/citizen/CitizenComplaints';
import CitizenCertificates from './pages/citizen/CitizenCertificates';
import CitizenTax from './pages/citizen/CitizenTax';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminComplaints from './pages/admin/AdminComplaints';
import AdminCertificates from './pages/admin/AdminCertificates';
import AdminNotices from './pages/admin/AdminNotices';

const STAFF_ROLES = ['ADMIN', 'SARPANCH', 'STAFF'];

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<RegisterCitizen />} />
          <Route path="/register-staff" element={<RegisterStaff />} />
          <Route path="/notices" element={<NoticeBoard />} />

          {/* Citizen routes */}
          <Route path="/citizen/dashboard" element={
            <ProtectedRoute roles={['CITIZEN']}><CitizenDashboard /></ProtectedRoute>
          } />
          <Route path="/citizen/complaints" element={
            <ProtectedRoute roles={['CITIZEN']}><CitizenComplaints /></ProtectedRoute>
          } />
          <Route path="/citizen/certificates" element={
            <ProtectedRoute roles={['CITIZEN']}><CitizenCertificates /></ProtectedRoute>
          } />
          <Route path="/citizen/tax" element={
            <ProtectedRoute roles={['CITIZEN']}><CitizenTax /></ProtectedRoute>
          } />

          {/* Admin / Sarpanch / Staff routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute roles={STAFF_ROLES}><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/complaints" element={
            <ProtectedRoute roles={STAFF_ROLES}><AdminComplaints /></ProtectedRoute>
          } />
          <Route path="/admin/certificates" element={
            <ProtectedRoute roles={STAFF_ROLES}><AdminCertificates /></ProtectedRoute>
          } />
          <Route path="/admin/notices" element={
            <ProtectedRoute roles={STAFF_ROLES}><AdminNotices /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
