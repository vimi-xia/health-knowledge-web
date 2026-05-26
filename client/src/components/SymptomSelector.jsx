import './SymptomSelector.css';

export default function SymptomSelector({ allSymptoms, selected, onToggle }) {
  const grouped = {};
  allSymptoms.forEach((s) => {
    const key = s.charAt(0);
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(s);
  });

  return (
    <div className="symptom-selector">
      <p className="selector-hint">点击选择您的症状（可多选），系统将匹配最可能的疾病</p>
      <div className="selected-area">
        {selected.length === 0 && (
          <span className="placeholder">尚未选择症状...</span>
        )}
        {selected.map((s) => (
          <span key={s} className="sel-tag" onClick={() => onToggle(s)}>
            {s} ✕
          </span>
        ))}
      </div>
      <div className="symptom-pool">
        {Object.keys(grouped).sort().map((letter) => (
          <div key={letter} className="symptom-group">
            <span className="group-label">{letter}</span>
            <div className="group-items">
              {grouped[letter].map((s) => (
                <span
                  key={s}
                  className={`sym-option ${selected.includes(s) ? 'active' : ''}`}
                  onClick={() => onToggle(s)}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
