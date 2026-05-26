import './StageTimeline.css';

export default function StageTimeline({ stages, color }) {
  return (
    <div className="stage-timeline">
      {stages.map((stage, i) => (
        <div key={i} className="stage-item">
          <div className="stage-marker" style={{ background: color }}>
            <span className="stage-order">{stage.order}</span>
          </div>
          <div className="stage-content">
            <div className="stage-header">
              <h4>{stage.name}</h4>
              <span className="stage-duration">{stage.duration}</span>
            </div>
            <p className="stage-desc">{stage.description}</p>
            <div className="stage-symptoms">
              {stage.symptoms.map((s) => (
                <span key={s} className="sym-tag">{s}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
