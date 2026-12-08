import { Link, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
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
      <main>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/book" element={<BookParcelPage />} />
          <Route path="/parcels" element={<MyParcelsPage />} />
          <Route path="/agent" element={<AgentPanel />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
