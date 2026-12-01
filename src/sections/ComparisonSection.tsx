import { CAMERA_LIST, type CameraType } from '../data/cameras';

interface ComparisonSectionProps {
  onPickCamera: (type: CameraType) => void;
}

export function ComparisonSection({ onPickCamera }: ComparisonSectionProps) {
  return (
    <section id="perbandingan" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Perbandingan 3 Tipe Kamera</h2>
            <p className="section-lead">
              Pahami perbedaan sistem jendela bidik, ukuran, dan fleksibilitas lensa sebelum memilih kamera praktik.
            </p>
          </div>
        </div>

        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th scope="col">Aspek</th>
                {CAMERA_LIST.map((cam) => (
                  <th key={cam.id} scope="col">
                    {cam.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Sistem Viewfinder</th>
                {CAMERA_LIST.map((cam) => (
                  <td key={cam.id}>{cam.viewfinder}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Ukuran &amp; Bobot</th>
                {CAMERA_LIST.map((cam) => (
                  <td key={cam.id}>{cam.sizeWeight}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Fleksibilitas Lensa</th>
                {CAMERA_LIST.map((cam) => (
                  <td key={cam.id}>{cam.lensFlexibility}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Cocok Untuk</th>
                {CAMERA_LIST.map((cam) => (
                  <td key={cam.id}>{cam.bestFor}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Aksi</th>
                {CAMERA_LIST.map((cam) => (
                  <td key={cam.id}>
                    <button
                      type="button"
                      className="btn-secondary compare-pick-btn"
                      onClick={() => onPickCamera(cam.id)}
                    >
                      Lihat model 3D {cam.name}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
