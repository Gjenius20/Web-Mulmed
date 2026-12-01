import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quiz';

export function useQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedIndex = answers[currentIndex];
  const score = answers.reduce<number>(
    (total, ans, idx) => (ans === QUIZ_QUESTIONS[idx].correctIndex ? total + 1 : total),
    0
  );

  const selectOption = (optionIdx: number) => {
    if (answers[currentIndex] !== null) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIdx;
      return next;
    });
  };

  const nextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setIsFinished(false);
  };

  return {
    questions: QUIZ_QUESTIONS,
    currentIndex,
    currentQuestion,
    selectedIndex,
    answers,
    score,
    isFinished,
    selectOption,
    nextQuestion,
    resetQuiz
  };
}
