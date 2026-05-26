import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DiseaseList from './pages/DiseaseList';
import DiseaseDetail from './pages/DiseaseDetail';
import SymptomSearch from './pages/SymptomSearch';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diseases" element={<DiseaseList />} />
          <Route path="/diseases/:id" element={<DiseaseDetail />} />
          <Route path="/symptoms" element={<SymptomSearch />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
