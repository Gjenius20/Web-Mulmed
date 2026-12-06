import { MOBILE_PRO_MAP } from '../data/mobileGuide';
import { useMobileGuide } from '../hooks/useMobileGuide';

interface MobileGuideSectionProps {
  onOpenExposure: () => void;
}

export function MobileGuideSection({ onOpenExposure }: MobileGuideSectionProps) {
  const {
    steps,
    activeStepIndex,
    setActiveStepIndex,
    activeStep,
    checklist,
    checkedIds,
    completedCount,
    toggleCheck,
    resetChecklist
  } = useMobileGuide();

  return (
    <section id="fotografi-hp" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Tutorial Praktik Fotografi dengan Handphone</h2>
            <p className="section-lead">
              Belum memegang DSLR atau Mirrorless? Terapkan konsep fokus, eksposur, dan komposisi langsung memakai kamera HP Anda.
            </p>
          </div>
        </div>

        <div className="mobile-guide-grid">
          <div className="mobile-tutorial-col">
            <div className="tutorial-step-tabs" role="tablist" aria-label="Langkah tutorial fotografi HP">
              {steps.map((step, idx) => (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  className={`tutorial-step-btn ${idx === activeStepIndex ? 'is-active' : ''}`}
                  aria-selected={idx === activeStepIndex}
                  onClick={() => setActiveStepIndex(idx)}
                >
                  {step.title}
                </button>
              ))}
            </div>

            <div className="tutorial-detail-card" role="tabpanel">
              <h3>{activeStep.title}</h3>
              <p className="tutorial-summary">{activeStep.summary}</p>
              <p className="tutorial-action">
                <strong>Praktik langsung:</strong> {activeStep.action}
              </p>
            </div>

            <div className="mobile-map-wrap">
              <h3>Padanan Kontrol Kamera ke Handphone</h3>
              <table className="mobile-map-table">
                <thead>
                  <tr>
                    <th scope="col">Konsep</th>
                    <th scope="col">DSLR / Mirrorless</th>
                    <th scope="col">Kamera HP</th>
                  </tr>
                </thead>
                <tbody>
                  {MOBILE_PRO_MAP.map((row) => (
                    <tr key={row.concept}>
                      <th scope="row">{row.concept}</th>
                      <td>{row.dslr}</td>
                      <td>{row.mobile}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="checklist-card" aria-label="Checklist latihan fotografi HP">
            <div className="checklist-head">
              <h3>Checklist Latihan di HP</h3>
              <span className="mono-val">
                {completedCount} dari {checklist.length} selesai
              </span>
            </div>
            <ul className="checklist-list">
              {checklist.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <li key={item.id}>
                    <label className={`checklist-item ${checked ? 'is-checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCheck(item.id)}
                      />
                      <span>{item.label}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <div className="checklist-actions">
              <button type="button" className="btn-secondary" onClick={resetChecklist}>
                Reset checklist
              </button>
              <button type="button" className="btn-primary" onClick={onOpenExposure}>
                Ulangi materi Segitiga Eksposur
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
