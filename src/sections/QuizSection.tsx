import { useQuiz } from '../hooks/useQuiz';

export function QuizSection() {
  const {
    questions,
    currentIndex,
    currentQuestion,
    selectedIndex,
    answers,
    score,
    isFinished,
    selectOption,
    nextQuestion,
    resetQuiz
  } = useQuiz();

  if (isFinished) {
    return (
      <section id="kuis" className="section-block">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Hasil Kuis Pemahaman Fotografi</h2>
              <p className="section-lead">
                Skor akhir Anda: <strong className="mono-val">{score} dari {questions.length}</strong> soal terjawab benar.
              </p>
            </div>
          </div>

          <div className="quiz-shell">
            <ul className="quiz-summary-list">
              {questions.map((q, idx) => {
                const isCorrect = answers[idx] === q.correctIndex;
                return (
                  <li key={q.id} className="quiz-summary-item">
                    <div>
                      <span className="quiz-topic">{q.topic}</span>
                      <p className="quiz-summary-q">{idx + 1}. {q.question}</p>
                    </div>
                    <span className={`quiz-status-tag ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                      {isCorrect ? 'Benar' : 'Salah'}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="quiz-actions">
              <button type="button" className="btn-primary" onClick={resetQuiz}>
                Ulangi kuis
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const hasAnswered = selectedIndex !== null;
  const isLast = currentIndex === questions.length - 1;

  return (
    <section id="kuis" className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Kuis Pemahaman Materi Fotografi</h2>
            <p className="section-lead">
              Uji pemahaman Anda tentang fungsi tombol, tipe kamera, Segitiga Eksposur, dan fakta kamera.
            </p>
          </div>
        </div>

        <div className="quiz-shell">
          <div className="quiz-meta">
            <span className="quiz-topic">{currentQuestion.topic}</span>
            <span className="mono-val">
              Soal {currentIndex + 1} dari {questions.length}
            </span>
          </div>

          <h3 className="quiz-question">{currentQuestion.question}</h3>

          <div className="quiz-options" role="group" aria-label="Pilihan jawaban">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedIndex === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;
              let stateClass = '';
              let statusText = '';

              if (hasAnswered) {
                if (isCorrectOption) {
                  stateClass = 'is-correct';
                  statusText = 'Benar';
                } else if (isSelected) {
                  stateClass = 'is-wrong';
                  statusText = 'Salah';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  className={`quiz-option-btn ${stateClass}`}
                  disabled={hasAnswered}
                  onClick={() => selectOption(idx)}
                >
                  <span>{opt}</span>
                  {statusText && <span className="quiz-option-tag">{statusText}</span>}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div className="quiz-feedback" role="status" aria-live="polite">
              <p>
                <strong>
                  {selectedIndex === currentQuestion.correctIndex ? 'Jawaban tepat.' : 'Kurang tepat.'}
                </strong>{' '}
                {currentQuestion.explanation}
              </p>
              <button type="button" className="btn-primary" onClick={nextQuestion}>
                {isLast ? 'Lihat hasil' : 'Soal berikutnya'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
