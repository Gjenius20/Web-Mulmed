import { useEffect, useRef } from 'react';
import {
  CAMERA_FUN_FACTS,
  CAMERA_HISTORY,
  CAMERA_LIST,
  type CameraSpec,
  type CameraType
} from '../data/cameras';
import { CameraViewer } from '../scene/CameraViewer';

interface ExploreSectionProps {
  activeType: CameraType;
  activeSpec: CameraSpec;
  activeComponentId: string | null;
  pinsVisible: boolean;
  modelSource: 'glb' | 'procedural';
  viewerStatus: string | null;
  onSelectType: (type: CameraType) => void;
  onSelectComponent: (id: string | null) => void;
  onTogglePins: () => void;
  onModelLoaded: (source: 'glb' | 'procedural') => void;
  onViewerStatus: (status: string | null) => void;
}

export function ExploreSection({
  activeType,
  activeSpec,
  activeComponentId,
  pinsVisible,
  modelSource,
  viewerStatus,
  onSelectType,
  onSelectComponent,
  onTogglePins,
  onModelLoaded,
  onViewerStatus
}: ExploreSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hotspotLayerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<CameraViewer | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const hotspotLayer = hotspotLayerRef.current;
    if (!container || !hotspotLayer) return;

    const viewer = new CameraViewer(container, hotspotLayer, {
      onSelectComponent: (id) => onSelectComponent(id),
      onModelLoaded: (source) => {
        onModelLoaded(source);
        onViewerStatus(null);
      },
      onError: (msg) => onViewerStatus(msg)
    });
    viewerRef.current = viewer;

    return () => {
      viewer.dispose();
      viewerRef.current = null;
    };
  }, [onModelLoaded, onSelectComponent, onViewerStatus]);

  useEffect(() => {
    viewerRef.current?.setCameraSpec(activeSpec);
  }, [activeSpec]);

  useEffect(() => {
    viewerRef.current?.setHotspotsVisible(pinsVisible);
  }, [pinsVisible]);

  const selectedComponent = activeSpec.components.find((c) => c.id === activeComponentId);

  const handleComponentClick = (id: string) => {
    onSelectComponent(id);
    viewerRef.current?.focusComponent(id);
  };

  return (
    <section id="eksplorasi" className="section-explore">
      <div className="container">
        <div className="explore-header">
          <div>
            <h1>Kenali Fungsi Tombol dan Tipe Kamera dalam 3D</h1>
            <p className="hero-lead">
              Putar model kamera, klik pin bernomor atau pilih komponen dari daftar untuk melihat fungsi tiap tombol secara langsung.
            </p>
          </div>
          <div className="camera-switcher" role="tablist" aria-label="Pilih tipe kamera">
            {CAMERA_LIST.map((cam) => (
              <button
                key={cam.id}
                type="button"
                role="tab"
                className={`switcher-tab ${cam.id === activeType ? 'is-active' : ''}`}
                aria-selected={cam.id === activeType}
                onClick={() => onSelectType(cam.id)}
              >
                {cam.name}
              </button>
            ))}
          </div>
        </div>

        <div className="workspace-grid">
          <div className="viewport-shell">
            <div className="viewport-canvas-wrap" ref={containerRef}>
              <div className="hotspot-layer" ref={hotspotLayerRef} />
              {viewerStatus && (
                <div className="viewer-status" role="status" aria-live="polite">
                  {viewerStatus}
                </div>
              )}
            </div>
            <div className="viewport-toolbar">
              <span className="model-source-note">
                {modelSource === 'glb'
                  ? 'Sumber model: File .glb'
                  : 'Sumber model: Prosedural 3D bawaan'}
              </span>
              <div className="toolbar-actions">
                <button type="button" className="btn-secondary" onClick={onTogglePins}>
                  {pinsVisible ? 'Sembunyikan pin' : 'Tampilkan pin'}
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => viewerRef.current?.resetView(false)}
                >
                  Reset sudut pandang
                </button>
              </div>
            </div>
          </div>

          <aside className="inspector-panel" aria-label="Detail komponen kamera">
            <div className="detail-card">
              {selectedComponent ? (
                <>
                  <div className="detail-meta">{activeSpec.name}</div>
                  <h3 className="detail-title">{selectedComponent.label}</h3>
                  <p className="detail-summary">{selectedComponent.summary}</p>
                  <p className="detail-usage">
                    <strong>Kapan digunakan:</strong> {selectedComponent.whenToUse}
                  </p>
                </>
              ) : (
                <p className="detail-empty">
                  Pilih salah satu pin angka pada model 3D atau klik nama tombol di bawah untuk melihat penjelasan fungsinya.
                </p>
              )}
            </div>

            <div className="component-list-wrap">
              <h2 className="list-heading">Daftar Komponen ({activeSpec.name})</h2>
              <ul className="component-list">
                {activeSpec.components.map((comp, idx) => (
                  <li key={comp.id}>
                    <button
                      type="button"
                      className={`component-item-btn ${comp.id === activeComponentId ? 'is-active' : ''}`}
                      onClick={() => handleComponentClick(comp.id)}
                    >
                      <span className="comp-num">{idx + 1}</span>
                      <span>{comp.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="explore-context-grid">
          <div className="history-block">
            <h2>Sejarah Singkat Kamera</h2>
            <ol className="history-list">
              {CAMERA_HISTORY.map((item) => (
                <li key={item.year} className="history-item">
                  <div className="history-thumb">
                    <img
                      src={item.image}
                      width={160}
                      height={120}
                      loading="lazy"
                      alt={item.alt}
                    />
                  </div>
                  <div className="history-body">
                    <span className="history-year">{item.year}</span>
                    <h3>{item.title}</h3>
                    <p className="history-figure-name">{item.figure}</p>
                    <p className="history-figure-bio">{item.figureBio}</p>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="funfacts-block">
            <h2>Fakta Menarik Kamera</h2>
            <ul className="funfacts-list">
              {CAMERA_FUN_FACTS.map((fact) => (
                <li key={fact.title} className="funfact-item">
                  <h3>{fact.title}</h3>
                  <p>{fact.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
