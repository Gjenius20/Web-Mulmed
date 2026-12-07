import type { CSSProperties } from 'react';
import {
  APERTURE_STOPS,
  EXPOSURE_GUIDES,
  EXPOSURE_PRESETS,
  ISO_STOPS,
  SHUTTER_STOPS
} from '../data/exposure';
import { useExposure } from '../hooks/useExposure';

export function ExposureSection() {
  const {
    apertureIdx,
    shutterIdx,
    isoIdx,
    apertureLabel,
    shutterLabel,
    isoLabel,
    presetNote,
    activeGuideId,
    setActiveGuideId,
    activeGuide,
    blurPx,
    motionBlur,
    trailWidth,
    noiseOpacity,
    brightness,
    meterLabel,
    applyPreset,
    updateAperture,
    updateShutter,
    updateIso
  } = useExposure();

  return (
    <section id="eksposur" className="section-block section-alt">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Segitiga Eksposur: Aperture, Shutter Speed, dan ISO</h2>
            <p className="section-lead">
              Geser ketiga pengaturan di bawah ini untuk melihat bagaimana cahaya, ketajaman latar, dan gerak saling memengaruhi.
            </p>
          </div>
        </div>

        <div className="exposure-grid">
          <div className="exposure-preview-panel">
            <div
              className="exposure-stage"
              style={{ filter: `brightness(${brightness.toFixed(2)})` }}
              aria-label="Ilustrasi visual efek Aperture, Shutter Speed, dan ISO"
            >
              <div className="stage-bg" style={{ filter: `blur(${blurPx.toFixed(1)}px)` }}>
                <div className="stage-bokeh-dot dot-a" />
                <div className="stage-bokeh-dot dot-b" />
                <div className="stage-bokeh-dot dot-c" />
              </div>
              <div className="stage-subject">
                <div className="subject-ring" />
                <span className="subject-label">Subjek</span>
              </div>
              <div
                className="stage-runner"
                style={
                  {
                    filter: `blur(${motionBlur.toFixed(1)}px)`,
                    '--trail-width': `${trailWidth}px`
                  } as CSSProperties
                }
                aria-hidden="true"
              >
                <span className="runner-bar" />
                <span className="runner-dot" />
              </div>
              <div className="stage-noise" style={{ opacity: noiseOpacity }} />
            </div>

            <div className="exposure-readout">
              <div className="readout-item">
                <span className="readout-label">Aperture</span>
                <strong className="mono-val">{apertureLabel}</strong>
              </div>
              <div className="readout-item">
                <span className="readout-label">Shutter</span>
                <strong className="mono-val">{shutterLabel}</strong>
              </div>
              <div className="readout-item">
                <span className="readout-label">ISO</span>
                <strong className="mono-val">{isoLabel}</strong>
              </div>
              <div className="readout-item">
                <span className="readout-label">Meteran</span>
                <strong className="mono-val">{meterLabel}</strong>
              </div>
            </div>
            <p className="note-muted">
              Catatan: pratinjau di atas adalah ilustrasi konsep untuk membantu memahami arah perubahan, bukan simulasi optik lensa asli.
            </p>
          </div>

          <div className="exposure-controls-panel">
            <div className="preset-row" role="group" aria-label="Preset contoh pemotretan">
              {EXPOSURE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="btn-secondary preset-btn"
                  onClick={() => applyPreset(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <p className="preset-note">{presetNote}</p>

            <div className="slider-group">
              <label htmlFor="slider-aperture">
                <span>Aperture (Bukaan Lensa)</span>
                <span className="mono-val">{apertureLabel}</span>
              </label>
              <input
                id="slider-aperture"
                type="range"
                min={0}
                max={APERTURE_STOPS.length - 1}
                value={apertureIdx}
                onChange={(e) => updateAperture(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <label htmlFor="slider-shutter">
                <span>Shutter Speed (Kecepatan Rana)</span>
                <span className="mono-val">{shutterLabel}</span>
              </label>
              <input
                id="slider-shutter"
                type="range"
                min={0}
                max={SHUTTER_STOPS.length - 1}
                value={shutterIdx}
                onChange={(e) => updateShutter(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <label htmlFor="slider-iso">
                <span>ISO (Sensitivitas Sensor)</span>
                <span className="mono-val">{isoLabel}</span>
              </label>
              <input
                id="slider-iso"
                type="range"
                min={0}
                max={ISO_STOPS.length - 1}
                value={isoIdx}
                onChange={(e) => updateIso(Number(e.target.value))}
              />
            </div>

            <div className="guide-tabs" role="tablist" aria-label="Penjelasan pilar eksposur">
              {EXPOSURE_GUIDES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  className={`guide-tab ${g.id === activeGuideId ? 'is-active' : ''}`}
                  aria-selected={g.id === activeGuideId}
                  onClick={() => setActiveGuideId(g.id)}
                >
                  {g.title}
                </button>
              ))}
            </div>
            <div className="guide-box" role="tabpanel">
              <p className="guide-short">{activeGuide.short}</p>
              <p className="guide-detail">{activeGuide.detail}</p>
            </div>
          </div>
        </div>

        <div className="exposure-theory">
          <figure className="theory-figure">
            <img
              src="/images/segitiga-eksposur.jpg"
              width={900}
              height={506}
              alt="Diagram Segitiga Eksposur: hubungan Aperture f/1.4 sampai f/16, Shutter Speed 1/8 sampai 1/1000 detik, dan ISO 100 sampai 12800"
            />
            <figcaption>
              Cara membaca diagram: setiap sisi mewakili satu parameter (Aperture di kiri, Shutter Speed di kanan, ISO di bawah). Garis merah dan kuning menunjukkan dua kombinasi berbeda yang menghasilkan kecerahan setara.
            </figcaption>
          </figure>

          <div className="theory-content">
            <h3>Cara Mudah Membaca Segitiga Eksposur</h3>
            <p>
              Setiap geser <strong>1 langkah (1 stop)</strong> pada salah satu sisi membuat foto jadi <strong>2x lebih terang</strong> atau <strong>setengah lebih gelap</strong>.
            </p>

            <ul className="theory-list">
              <li>
                <strong>Aperture (kiri):</strong> Angka kecil (<code>f/1.4</code>) = lebih terang dan latar blur. Angka besar (<code>f/16</code>) = lebih gelap dan semua tajam.
              </li>
              <li>
                <strong>Shutter (kanan):</strong> Lebih lambat (<code>1/8s</code>) = lebih terang dan gerak blur. Lebih cepat (<code>1/1000s</code>) = lebih gelap dan gerak membeku.
              </li>
              <li>
                <strong>ISO (bawah):</strong> Angka kecil (<code>100</code>) = gambar bersih halus. Angka besar (<code>12800</code>) = lebih terang, tetapi muncul bintik noise.
              </li>
            </ul>

            <div className="formula-box" aria-label="Aturan keseimbangan eksposur">
              <div><code>Aturan Seimbang: Naik +1 langkah = Turun -1 langkah</code></div>
            </div>

            <p className="theory-example">
              <strong>Contoh titik pada diagram:</strong> Titik merah (<code>f/2.8</code>, <code>1/15s</code>, <code>ISO 1600</code>) dan titik kuning (<code>f/2</code>, <code>1/60s</code>, <code>ISO 3200</code>) menghasilkan kecerahan yang sama (<code>+1 Aperture, -2 Shutter, +1 ISO = 0</code>), hanya berbeda pada blur dan noise.
            </p>

            <details className="formula-details">
              <summary>Lihat rumus matematis (Exposure Value)</summary>
              <div className="formula-box">
                <div><code>EV = log2(N^2 / t)</code> <span>(N = f-stop Aperture, t = Shutter dalam detik)</span></div>
                <div><code>EV_total = EV_100 + log2(ISO / 100)</code></div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
