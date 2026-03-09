/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, CheckCircle2, XCircle, Timer, Brain } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    category: "Science",
    text: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
  },
  {
    id: 2,
    category: "Geography",
    text: "What is the capital of France?",
    options: ["London", "Berlin", "Madrid", "Paris"],
    correctAnswer: 3,
  },
  {
    id: 3,
    category: "Technology",
    text: "Who co-founded Microsoft alongside Bill Gates?",
    options: ["Steve Jobs", "Paul Allen", "Elon Musk", "Jeff Bezos"],
    correctAnswer: 1,
  },
  {
    id: 4,
    category: "Science",
    text: "What is the chemical symbol for Gold?",
    options: ["Gd", "Ag", "Au", "Fe"],
    correctAnswer: 2,
  },
  {
    id: 5,
    category: "History",
    text: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: 2,
  }
];

type GameState = 'START' | 'PLAYING' | 'RESULT';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'PLAYING' && !isAnswered && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(-1); // Time's up
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, isAnswered]);

  const startGame = () => {
    setGameState('PLAYING');
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTimeLeft(15);
  };

  const handleAnswer = (index: number) => {
    if (isAnswered) return;

    setSelectedAnswer(index);
    setIsAnswered(true);

    if (index === QUESTIONS[currentQuestionIndex].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex < QUESTIONS.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setTimeLeft(15);
      } else {
        setGameState('RESULT');
      }
    }, 1500);
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#141414] font-sans flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {gameState === 'START' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-black/5 text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-50 rounded-full mb-6">
                <Brain className="w-10 h-10 text-emerald-600" />
              </div>
              <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">Quick Quiz Master</h1>
              <p className="text-stone-500 mb-8 max-w-md mx-auto">
                Test your knowledge across science, history, and more. You have 15 seconds per question.
              </p>
              <button
                onClick={startGame}
                className="bg-[#141414] text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 mx-auto"
              >
                Start Quiz
              </button>
            </motion.div>
          )}

          {gameState === 'PLAYING' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-black/5"
            >
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-stone-400">
                    Question {currentQuestionIndex + 1} of {QUESTIONS.length}
                  </span>
                  <span className="px-2 py-1 bg-stone-100 rounded text-[10px] font-mono uppercase text-stone-500">
                    {currentQuestion.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-stone-600">
                  <Timer className={`w-4 h-4 ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : ''}`} />
                  <span className={`font-mono font-medium ${timeLeft <= 5 ? 'text-red-500' : ''}`}>
                    {timeLeft}s
                  </span>
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-medium mb-8 leading-tight">
                {currentQuestion.text}
              </h2>

              <div className="grid gap-3">
                {currentQuestion.options.map((option, index) => {
                  let buttonClass = "w-full p-4 rounded-2xl border text-left transition-all flex justify-between items-center ";
                  
                  if (!isAnswered) {
                    buttonClass += "border-stone-200 hover:border-[#141414] hover:bg-stone-50";
                  } else {
                    if (index === currentQuestion.correctAnswer) {
                      buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-700";
                    } else if (index === selectedAnswer) {
                      buttonClass += "border-red-500 bg-red-50 text-red-700";
                    } else {
                      buttonClass += "border-stone-100 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      disabled={isAnswered}
                      className={buttonClass}
                    >
                      <span className="font-medium">{option}</span>
                      {isAnswered && index === currentQuestion.correctAnswer && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      )}
                      {isAnswered && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 h-1 w-full bg-stone-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                  className="h-full bg-[#141414]"
                />
              </div>
            </motion.div>
          )}

          {gameState === 'RESULT' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-black/5 text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-50 rounded-full mb-6">
                <Trophy className="w-10 h-10 text-yellow-600" />
              </div>
              <h2 className="text-3xl font-medium mb-2">Quiz Completed!</h2>
              <p className="text-stone-500 mb-8">
                You scored <span className="text-[#141414] font-bold">{score}</span> out of <span className="text-[#141414] font-bold">{QUESTIONS.length}</span>
              </p>
              
              <div className="bg-stone-50 rounded-2xl p-6 mb-8">
                <div className="text-sm font-mono uppercase tracking-widest text-stone-400 mb-2">Performance</div>
                <div className="text-2xl font-medium">
                  {score === QUESTIONS.length ? "Perfect Score! 🌟" : 
                   score >= QUESTIONS.length / 2 ? "Great Job! 👍" : 
                   "Keep Practicing! 📚"}
                </div>
              </div>

              <button
                onClick={startGame}
                className="bg-[#141414] text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 mx-auto"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
