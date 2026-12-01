import { Fragment } from 'react';
import { useSnellen } from '../hooks/useSnellen';

export function SnellenSection() {
  const { rows, activeEye, setActiveEye, leftResult, rightResult, shuffleRows, markRow } =
    useSnellen();

  return (
    <section id="ice-breaking" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Ice Breaking: Tes Ketajaman Mata (Snellen Chart)</h2>
            <p className="section-lead">
              Aktivitas selingan kelas sebelum memotret dengan viewfinder. Coba baca dari baris terbesar sampai terkecil.
            </p>
          </div>
        </div>

        <div className="snellen-layout">
          <div className="snellen-board-wrap">
            <div className="snellen-board" aria-label="Papan huruf Snellen">
              {rows.map((letters, index) => {
                const rowNum = index + 1;
                const isMarked = leftResult === rowNum || rightResult === rowNum;
                return (
                  <Fragment key={rowNum}>
                    <button
                      type="button"
                      className={`snellen-row row-size-${rowNum} ${isMarked ? 'is-marked' : ''}`}
                      aria-label={`Baris ${rowNum}: ${letters.split('').join(' ')}`}
                      onClick={() => markRow(rowNum)}
                    >
                      <span className="snellen-row-num">{rowNum}</span>
                      <span className="snellen-letters">{letters.split('').join(' ')}</span>
                    </button>
                    {rowNum === 6 && <div className="snellen-bar bar-green" aria-hidden="true" />}
                    {rowNum === 8 && <div className="snellen-bar bar-red" aria-hidden="true" />}
                  </Fragment>
                );
              })}
            </div>
          </div>

          <div className="snellen-sidebar">
            <div className="snellen-steps">
              <h3>Langkah Bermain</h3>
              <ol>
                <li>
                  Atur jarak pandang yang nyaman dari layar (sekitar 1 sampai 2 meter untuk proyektor, atau sepanjang lengan untuk laptop).
                </li>
                <li>
                  Pilih mata yang diuji di bawah, tutup mata sebelahnya dengan telapak tangan.
                </li>
                <li>
                  Baca dari atas ke bawah, lalu klik baris terkecil yang masih terbaca jelas.
                </li>
              </ol>
            </div>

            <div className="snellen-controls">
              <div className="eye-toggle" role="group" aria-label="Pilih mata yang sedang diuji">
                <button
                  type="button"
                  className={`btn-secondary eye-btn ${activeEye === 'left' ? 'is-active' : ''}`}
                  onClick={() => setActiveEye('left')}
                >
                  Mata Kiri
                </button>
                <button
                  type="button"
                  className={`btn-secondary eye-btn ${activeEye === 'right' ? 'is-active' : ''}`}
                  onClick={() => setActiveEye('right')}
                >
                  Mata Kanan
                </button>
              </div>
              <button type="button" className="btn-primary" onClick={shuffleRows}>
                Acak huruf
              </button>
            </div>

            <div className="snellen-results">
              <div className="result-row">
                <span>Baris terkecil Mata Kiri:</span>
                <strong className="mono-val">
                  {leftResult ? `Baris ${leftResult} dari 11` : 'Belum dipilih'}
                </strong>
              </div>
              <div className="result-row">
                <span>Baris terkecil Mata Kanan:</span>
                <strong className="mono-val">
                  {rightResult ? `Baris ${rightResult} dari 11` : 'Belum dipilih'}
                </strong>
              </div>
            </div>

            <div className="snellen-trivia">
              <h3>Kaitan dengan Kamera: Diopter Adjustment</h3>
              <p>
                Di samping viewfinder DSLR dan Mirrorless terdapat roda kecil bertanda plus dan minus (+/-) bernama Diopter Adjustment. Putar roda ini agar tampilan angka dan titik fokus di viewfinder tetap tajam sesuai kondisi mata Anda tanpa harus selalu memakai kacamata.
              </p>
            </div>

            <p className="snellen-disclaimer" role="note">
              <strong>Disclaimer:</strong> Fitur ini hanya untuk hiburan dan ice breaking kelas. Ukuran huruf bergantung pada ukuran layar perangkat Anda dan bukan merupakan alat pemeriksaan atau diagnosis medis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
