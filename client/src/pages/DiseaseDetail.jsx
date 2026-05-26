import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDiseaseById } from '../services/api';
import StageTimeline from '../components/StageTimeline';
import './DiseaseDetail.css';

export default function DiseaseDetail() {
  const { id } = useParams();
  const [disease, setDisease] = useState(null);
  const [tab, setTab] = useState('stages');

  useEffect(() => {
    getDiseaseById(id).then((res) => setDisease(res.data)).catch(() => {});
  }, [id]);

  if (!disease) {
    return <div className="detail-page"><p className="loading">加载中...</p></div>;
  }

  const tabs = [
    { key: 'stages', label: '病程阶段' },
    { key: 'treatment', label: '治疗方案' },
    { key: 'diet', label: '饮食建议' },
    { key: 'doctor', label: '就医指引' },
  ];

  return (
    <div className="detail-page">
      <Link to="/diseases" className="back-link">&larr; 返回疾病库</Link>

      <div className="disease-header" style={{ borderLeftColor: disease.color }}>
        <span className="disease-icon-lg">{disease.icon}</span>
        <div>
          <h1>{disease.name}</h1>
          <span className="category-badge">{disease.category}</span>
        </div>
      </div>

      <p className="disease-desc">{disease.description}</p>

      <div className="all-symptoms">
        <h4>相关症状</h4>
        <div className="sym-tags">
          {disease.symptoms.map((s) => (
            <span key={s} className="sym-tag-lg" style={{ borderColor: disease.color }}>
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="tab-bar">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key)}
            style={tab === t.key ? { borderBottomColor: disease.color, color: disease.color } : {}}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tab === 'stages' && (
          <StageTimeline stages={disease.stages} color={disease.color} />
        )}

        {tab === 'treatment' && (
          <div className="treatment-section">
            <div className="treatment-block">
              <h3>一般处理</h3>
              <ul>
                {disease.treatments.general.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="treatment-block">
              <h3>常用药物</h3>
              <div className="med-table">
                {disease.treatments.medication.map((med, i) => (
                  <div key={i} className="med-row">
                    <div className="med-name">{med.name}</div>
                    <div className="med-usage">{med.usage}</div>
                    <span className="med-type">{med.type}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="treatment-block">
              <h3>家庭疗法</h3>
              {disease.treatments.homeRemedy.map((rem, i) => (
                <div key={i} className="remedy-card">
                  <h4>{rem.name}</h4>
                  <p className="recipe">{rem.recipe}</p>
                  <p className="effect">{rem.effect}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'diet' && (
          <div className="diet-section">
            <div className="diet-block recommend">
              <h3>推荐食物</h3>
              <ul>
                {disease.diet.recommend.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="diet-block avoid">
              <h3>避免食物</h3>
              <ul>
                {disease.diet.avoid.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="diet-tip">
              <strong>饮食小贴士：</strong>{disease.diet.tips}
            </div>
          </div>
        )}

        {tab === 'doctor' && (
          <div className="doctor-section">
            <div className="warning-box">
              <h3>出现以下情况请及时就医</h3>
              <ul>
                {disease.whenToSeeDoctor.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
