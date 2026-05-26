import './DiseaseCard.css';

export default function DiseaseCard({ disease, compact }) {
  return (
    <div
      className={`disease-card ${compact ? 'compact' : ''}`}
      style={{ '--card-color': disease.color }}
    >
      <div className="card-visual" style={{ background: `${disease.color}22` }}>
        <span className="card-icon">{disease.icon}</span>
      </div>
      <div className="card-body">
        <h3>{disease.name}</h3>
        <span className="card-category">{disease.category}</span>
        {!compact && <p className="card-desc">{disease.description}</p>}
        <div className="card-symptoms">
          {disease.symptoms.slice(0, compact ? 3 : 5).map((s) => (
            <span key={s} className="symptom-tag">{s}</span>
          ))}
          {disease.symptoms.length > (compact ? 3 : 5) && (
            <span className="symptom-tag more">+{disease.symptoms.length - (compact ? 3 : 5)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
