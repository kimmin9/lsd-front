import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import NoteListPage from '../pages/NoteListPage';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/home" element={<HomePage />} />
    <Route path="*" element={<Navigate to="/login" replace />} />
    <Route path="/notes" element={<NoteListPage />} />
  </Routes>
);

export default AppRoutes;
