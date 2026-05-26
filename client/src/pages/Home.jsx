import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategories } from '../services/api';
import CategoryIcon from '../components/CategoryIcon';
import './Home.css';

export default function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>了解常见小疾病</h1>
          <p>从发病到痊愈，科学认识每种疾病的完整过程</p>
          <div className="hero-actions">
            <Link to="/symptoms" className="btn-primary">症状自查</Link>
            <Link to="/diseases" className="btn-secondary">浏览疾病库</Link>
          </div>
        </div>
        <div className="hero-illustration">
          <span className="hero-icon">🏥</span>
        </div>
      </section>

      <section className="categories-section">
        <h2>按分类浏览</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              to={`/diseases?category=${encodeURIComponent(cat.name)}`}
              key={cat.name}
              className="category-card"
            >
              <div className="cat-visual">
                <CategoryIcon category={cat.name} size={44} />
              </div>
              <div className="cat-info">
                <h3>{cat.name}</h3>
                <span className="cat-count">{cat.count} 种疾病</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <h2>如何使用</h2>
        <div className="steps">
          <div className="step">
            <span className="step-num">1</span>
            <h4>选择症状</h4>
            <p>在症状自查页面选择您当前出现的症状</p>
          </div>
          <div className="step">
            <span className="step-num">2</span>
            <h4>查看匹配</h4>
            <p>系统根据症状匹配最可能的疾病</p>
          </div>
          <div className="step">
            <span className="step-num">3</span>
            <h4>了解详情</h4>
            <p>查看完整病程阶段、治疗方案和饮食建议</p>
          </div>
        </div>
      </section>

      <section className="disclaimer">
        <p><strong>免责声明：</strong>本站内容仅供参考和学习，不构成医疗建议。如有身体不适，请及时就医。</p>
      </section>
    </div>
  );
}
