import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Explorer from './pages/Explorer';
import Research from './pages/Research';
import Studio from './pages/Studio';
import Lab from './pages/Lab';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="explorer" element={<Explorer />} />
          <Route path="studio" element={<Studio />} />
          <Route path="lab" element={<Lab />} />
          <Route path="research" element={<Research />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
