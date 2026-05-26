import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllSymptoms, searchBySymptoms } from '../services/api';
import SymptomSelector from '../components/SymptomSelector';
import DiseaseCard from '../components/DiseaseCard';
import './SymptomSearch.css';

export default function SymptomSearch() {
  const [allSymptoms, setAllSymptoms] = useState([]);
  const [selected, setSelected] = useState([]);
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    getAllSymptoms().then((res) => setAllSymptoms(res.data)).catch(() => {});
  }, []);

  function toggleSymptom(symptom) {
    setSelected((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  }

  function handleSearch() {
    if (selected.length === 0) return;
    searchBySymptoms(selected).then((res) => {
      setResults(res.data);
      setSearched(true);
    }).catch(() => {});
  }

  return (
    <div className="symptom-search-page">
      <h1>症状自查</h1>
      <p className="subtitle">选择您正在经历的症状，系统将为您匹配可能的疾病</p>

      <SymptomSelector
        allSymptoms={allSymptoms}
        selected={selected}
        onToggle={toggleSymptom}
      />

      <button
        className="search-btn"
        disabled={selected.length === 0}
        onClick={handleSearch}
      >
        开始匹配 ({selected.length} 个症状)
      </button>

      {searched && (
        <div className="results-section">
          <h2>
            {results.length > 0
              ? `找到 ${results.length} 种可能相关的疾病`
              : '未找到匹配的疾病'}
          </h2>

          {results.length === 0 && (
            <div className="no-results">
              <p>没有疾病完全匹配您选择的症状组合。</p>
              <p className="hint">请尝试增加或减少症状选择，或直接浏览疾病库。</p>
              <Link to="/diseases" className="btn-secondary">浏览疾病库</Link>
            </div>
          )}

          <div className="results-list">
            {results.map((d) => (
              <Link to={`/diseases/${d.id}`} key={d.id}>
                <div className="result-item" style={{ borderLeftColor: d.color }}>
                  <div className="result-header">
                    <span className="result-icon">{d.icon}</span>
                    <div className="result-info">
                      <h3>{d.name}</h3>
                      <span className="result-cat">{d.category}</span>
                    </div>
                    <div className="match-score">
                      <div
                        className="score-bar"
                        style={{
                          width: `${Math.round(d.score * 100)}%`,
                          background: d.color,
                        }}
                      />
                      <span className="score-text">
                        匹配 {Math.round(d.score * 100)}%
                      </span>
                    </div>
                  </div>
                  <p className="result-desc">{d.description}</p>
                  <div className="result-symptoms">
                    {d.symptoms.map((s) => (
                      <span
                        key={s}
                        className={`rtag ${selected.includes(s) ? 'matched' : ''}`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
