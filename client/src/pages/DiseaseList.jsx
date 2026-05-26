import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getDiseases, getCategories } from '../services/api';
import DiseaseCard from '../components/DiseaseCard';
import './DiseaseList.css';

export default function DiseaseList() {
  const [diseases, setDiseases] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('query') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    const params = {};
    if (query) params.query = query;
    if (category) params.category = category;
    getDiseases(params).then((res) => setDiseases(res.data)).catch(() => {});
  }, [query, category]);

  function handleSearch(val) {
    setQuery(val);
    const params = {};
    if (val) params.query = val;
    if (category) params.category = category;
    setSearchParams(params);
  }

  function handleCategory(val) {
    setCategory(val);
    const params = {};
    if (query) params.query = query;
    if (val) params.category = val;
    setSearchParams(params);
  }

  return (
    <div className="disease-list-page">
      <h1>疾病知识库</h1>
      <p className="subtitle">共收录 {diseases.length} 种常见疾病的完整病程信息</p>

      <div className="filters">
        <input
          type="text"
          className="search-input"
          placeholder="搜索疾病名称、症状、分类..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
        />
        <div className="category-filters">
          <button
            className={`cat-btn ${category === '' ? 'active' : ''}`}
            onClick={() => handleCategory('')}
          >
            全部
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`cat-btn ${category === cat.name ? 'active' : ''}`}
              onClick={() => handleCategory(category === cat.name ? '' : cat.name)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {diseases.length === 0 ? (
        <div className="empty">
          <p>未找到匹配的疾病</p>
          <p className="hint">试试其他关键词或症状名称</p>
        </div>
      ) : (
        <div className="disease-grid">
          {diseases.map((d) => (
            <Link to={`/diseases/${d.id}`} key={d.id}>
              <DiseaseCard disease={d} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
