"use client";

import { useState } from "react";
import Image from "next/image";

type PersonalityType =
  | "bold-adventurer"
  | "cozy-classic"
  | "zen-minimalist"
  | "night-owl"
  | "artisan-snob"
  | "indulgent-treat";

interface Personality {
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

const personalities: Record<PersonalityType, Personality> = {
  "bold-adventurer": {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity and aren't afraid to take risks",
    image: "/images/bold-adventurer.jpg",
  },
  "cozy-classic": {
    name: "Cozy Classic",
    coffee: "House Drip with Cream",
    tagline: "You find comfort in tradition and appreciate the simple things",
    image: "/images/cozy-classic.jpg",
  },
  "zen-minimalist": {
    name: "Zen Minimalist",
    coffee: "Pour Over (Black)",
    tagline: "You believe less is more and savor every mindful moment",
    image: "/images/zen-minimalist.jpg",
  },
  "night-owl": {
    name: "Night Owl",
    coffee: "Cold Brew Concentrate",
    tagline: "You do your best work when the world goes quiet",
    image: "/images/night-owl.jpg",
  },
  "artisan-snob": {
    name: "Artisan Snob",
    coffee: "Single-Origin Chemex",
    tagline: "You have refined tastes and know exactly what you want",
    image: "/images/artisan-snob.jpg",
  },
  "indulgent-treat": {
    name: "Indulgent Treat",
    coffee: "Caramel Oat Milk Latte",
    tagline: "Life is short—you're here for the sweet moments",
    image: "/images/indulgent-treat.jpg",
  },
};

interface Answer {
  text: string;
  type: PersonalityType;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "Pick your ideal Saturday morning.",
    answers: [
      { text: "Up at dawn for a hike or adventure", type: "bold-adventurer" },
      { text: "Slow morning with a book and cozy blanket", type: "cozy-classic" },
      { text: "Quiet meditation and journaling", type: "zen-minimalist" },
      { text: "Sleep in—Saturday starts at noon", type: "night-owl" },
      { text: "Farmers market to find rare ingredients", type: "artisan-snob" },
      { text: "Brunch with friends and bottomless mimosas", type: "indulgent-treat" },
    ],
  },
  {
    question: "Your friend describes you as...",
    answers: [
      { text: "Fearless and always up for anything", type: "bold-adventurer" },
      { text: "Reliable and warm—the one everyone calls", type: "cozy-classic" },
      { text: "Calm and thoughtful", type: "zen-minimalist" },
      { text: "Creative and a bit mysterious", type: "night-owl" },
      { text: "Picky but worth impressing", type: "artisan-snob" },
      { text: "The life of the party", type: "indulgent-treat" },
    ],
  },
  {
    question: "What's your work style?",
    answers: [
      { text: "Jump in headfirst, figure it out later", type: "bold-adventurer" },
      { text: "Steady and consistent—no drama", type: "cozy-classic" },
      { text: "Deep focus with zero distractions", type: "zen-minimalist" },
      { text: "Bursts of genius at unconventional hours", type: "night-owl" },
      { text: "Meticulous—every detail matters", type: "artisan-snob" },
      { text: "Work hard, play harder", type: "indulgent-treat" },
    ],
  },
  {
    question: "Pick a vacation destination.",
    answers: [
      { text: "Patagonia—extreme hiking", type: "bold-adventurer" },
      { text: "A cabin in the mountains", type: "cozy-classic" },
      { text: "A silent retreat in Bali", type: "zen-minimalist" },
      { text: "Tokyo at night", type: "night-owl" },
      { text: "A wine and coffee tour in Italy", type: "artisan-snob" },
      { text: "All-inclusive resort with a pool bar", type: "indulgent-treat" },
    ],
  },
  {
    question: "Your guilty pleasure is...",
    answers: [
      { text: "Extreme sports videos", type: "bold-adventurer" },
      { text: "Rewatching comfort shows", type: "cozy-classic" },
      { text: "Organizing and decluttering", type: "zen-minimalist" },
      { text: "Late-night Wikipedia rabbit holes", type: "night-owl" },
      { text: "Expensive things you don't need", type: "artisan-snob" },
      { text: "Dessert before dinner", type: "indulgent-treat" },
    ],
  },
  {
    question: "What matters most in coffee?",
    answers: [
      { text: "Strength—wake me UP", type: "bold-adventurer" },
      { text: "Familiarity—my usual, please", type: "cozy-classic" },
      { text: "Purity—just the beans, nothing else", type: "zen-minimalist" },
      { text: "Caffeine content for the long haul", type: "night-owl" },
      { text: "Origin and roast profile", type: "artisan-snob" },
      { text: "Flavor—make it delicious", type: "indulgent-treat" },
    ],
  },
  {
    question: "Choose a superpower.",
    answers: [
      { text: "Super strength", type: "bold-adventurer" },
      { text: "Healing others", type: "cozy-classic" },
      { text: "Mind reading", type: "zen-minimalist" },
      { text: "Invisibility", type: "night-owl" },
      { text: "Time manipulation", type: "artisan-snob" },
      { text: "Flight", type: "indulgent-treat" },
    ],
  },
];

function getResult(answers: PersonalityType[]): PersonalityType {
  const counts: Record<PersonalityType, number> = {
    "bold-adventurer": 0,
    "cozy-classic": 0,
    "zen-minimalist": 0,
    "night-owl": 0,
    "artisan-snob": 0,
    "indulgent-treat": 0,
  };

  for (const answer of answers) {
    counts[answer]++;
  }

  let maxType: PersonalityType = "bold-adventurer";
  let maxCount = 0;

  for (const [type, count] of Object.entries(counts)) {
    if (count > maxCount) {
      maxCount = count;
      maxType = type as PersonalityType;
    }
  }

  return maxType;
}

export default function Home() {
  const [screen, setScreen] = useState<"start" | "quiz" | "result">("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (type: PersonalityType) => {
    const newAnswers = [...answers, type];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  };

  const handleRestart = () => {
    setScreen("start");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const result = screen === "result" ? personalities[getResult(answers)] : null;

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="quiz-card w-full max-w-lg rounded-3xl p-8 shadow-xl">
        {screen === "start" && (
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 text-5xl">☕</div>
            <h1 className="mb-4 text-3xl font-bold text-gray-800">
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="mb-8 text-gray-600">
              Answer 7 quick questions to discover your perfect brew and what it
              says about you.
            </p>
            <button
              onClick={handleStart}
              className="start-btn rounded-full px-8 py-4 text-lg font-bold text-white"
            >
              Start the Quiz
            </button>
          </div>
        )}

        {screen === "quiz" && (
          <div>
            <div className="mb-6">
              <div className="mb-2 text-sm font-semibold text-gray-500">
                Question {currentQuestion + 1} of {questions.length}
              </div>
              <div className="progress-bar h-2 rounded-full">
                <div
                  className="progress-fill h-full rounded-full"
                  style={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <h2 className="mb-6 text-2xl font-bold text-gray-800">
              {questions[currentQuestion].question}
            </h2>

            <div className="flex flex-col gap-3">
              {questions[currentQuestion].answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(answer.type)}
                  className="answer-btn rounded-xl px-4 py-3 text-left font-medium text-gray-700"
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {screen === "result" && result && (
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 text-lg font-semibold text-pink-500">
              Your Coffee Personality Is...
            </div>
            <h2 className="mb-2 text-3xl font-bold text-gray-800">
              {result.name}
            </h2>
            <p className="mb-6 text-gray-600">{result.tagline}</p>

            <div className="result-image relative mb-6 h-48 w-48 overflow-hidden rounded-full">
              <Image
                src={result.image}
                alt={result.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="mb-6 rounded-xl bg-gradient-to-r from-pink-100 to-orange-100 px-6 py-4">
              <div className="text-sm font-semibold text-gray-500">
                Your Perfect Drink
              </div>
              <div className="text-xl font-bold text-gray-800">
                {result.coffee}
              </div>
            </div>

            <button
              onClick={handleRestart}
              className="start-btn rounded-full px-8 py-3 font-bold text-white"
            >
              Take Quiz Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
