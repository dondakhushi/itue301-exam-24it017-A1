import { Link, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AgentPanel from './pages/AgentPanel.jsx';
import BookParcelPage from './pages/BookParcelPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import MyParcelsPage from './pages/MyParcelsPage.jsx';

function NotFoundPage() {
  return (
    <section className="page">
      <h1>Page not found</h1>
      <Link to="/">Return to the start page</Link>
    </section>
  );
}

export default function App() {
  return (
    <>
      <NavBar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route
            path="/book"
            element={
              <ProtectedRoute>
                <BookParcelPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-parcels"
            element={
              <ProtectedRoute>
                <MyParcelsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/agent"
            element={
              <ProtectedRoute>
                <AgentPanel />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
