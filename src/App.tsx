import { useActiveSection, type SectionId } from './hooks/useActiveSection';
import { useCameraExplorer } from './hooks/useCameraExplorer';
import { ComparisonSection } from './sections/ComparisonSection';
import { ExploreSection } from './sections/ExploreSection';
import { ExposureSection } from './sections/ExposureSection';
import { GallerySection } from './sections/GallerySection';
import { MobileGuideSection } from './sections/MobileGuideSection';
import { QuizSection } from './sections/QuizSection';
import { SnellenSection } from './sections/SnellenSection';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'eksplorasi', label: 'Eksplorasi 3D' },
  { id: 'perbandingan', label: 'Tipe Kamera' },
  { id: 'eksposur', label: 'Segitiga Eksposur' },
  { id: 'fotografi-hp', label: 'Fotografi HP' },
  { id: 'galeri', label: 'Galeri Karya' },
  { id: 'ice-breaking', label: 'Ice Breaking' },
  { id: 'kuis', label: 'Kuis' }
];

export function App() {
  const { activeSection, navigateTo } = useActiveSection();
  const explorer = useCameraExplorer();

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#eksplorasi"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('eksplorasi');
            }}
          >
            Lensa3D
          </a>
          <nav className="site-nav" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={isActive ? 'is-active' : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main>
        {activeSection === 'eksplorasi' && (
          <ExploreSection
            activeType={explorer.activeType}
            activeSpec={explorer.activeSpec}
            activeComponentId={explorer.activeComponentId}
            pinsVisible={explorer.pinsVisible}
            modelSource={explorer.modelSource}
            viewerStatus={explorer.viewerStatus}
            onSelectType={explorer.selectCameraType}
            onSelectComponent={explorer.setActiveComponentId}
            onTogglePins={explorer.togglePins}
            onModelLoaded={explorer.setModelSource}
            onViewerStatus={explorer.setViewerStatus}
          />
        )}

        {activeSection === 'perbandingan' && (
          <ComparisonSection
            onPickCamera={(type) => {
              explorer.selectCameraType(type);
              navigateTo('eksplorasi');
            }}
          />
        )}

        {activeSection === 'eksposur' && <ExposureSection />}

        {activeSection === 'fotografi-hp' && (
          <MobileGuideSection onOpenExposure={() => navigateTo('eksposur')} />
        )}

        {activeSection === 'galeri' && <GallerySection />}

        {activeSection === 'ice-breaking' && <SnellenSection />}

        {activeSection === 'kuis' && <QuizSection />}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>Lensa3D: Media pembelajaran interaktif dasar fotografi untuk siswa.</p>
        </div>
      </footer>
    </>
  );
}
