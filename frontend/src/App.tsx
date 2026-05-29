import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ChatPage from './pages/ChatPage';
import { useAuthStore } from './store/useAuthStore';

function App() {
  const accessToken = useAuthStore((state) => state.accessToken);

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={accessToken ? <ChatPage /> : <Navigate to="/login" />} 
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </Router>
  );
}

export default App;
