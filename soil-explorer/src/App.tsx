import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Explorer from './pages/Explorer';
import Research from './pages/Research';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="explorer" element={<Explorer />} />
          <Route path="research" element={<Research />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
