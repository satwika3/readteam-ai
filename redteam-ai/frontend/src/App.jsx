import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PasswordSimulator from './pages/PasswordSimulator';
import PhishingSimulator from './pages/PhishingSimulator';
import AwarenessTraining from './pages/AwarenessTraining';
import MLTrainingModule from './pages/MLTrainingModule';
import Layout from './components/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(!!localStorage.getItem('token'));

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />

        {/* Protected Routes inside Layout */}
        <Route path="/" element={isAuthenticated ? <Layout setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/login" />}>
          <Route index element={<Dashboard />} />
          <Route path="password-simulator" element={<PasswordSimulator />} />
          <Route path="phishing-simulator" element={<PhishingSimulator />} />
          <Route path="training" element={<AwarenessTraining />} />
          <Route path="ai-training" element={<MLTrainingModule />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
