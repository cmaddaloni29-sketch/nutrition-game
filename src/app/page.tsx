"use client";

import { useState } from "react";

const foods = [
  {
    name: "Pizza",
    servingSize: "1 slice (107g)",
    calories: 285,
    fat: "10g",
    saturatedFat: "4.5g",
    cholesterol: "22mg",
    sodium: "640mg",
    carbohydrates: "36g",
    fiber: "2g",
    sugar: "4g",
    protein: "12g",
    vitaminC: "0%",
    calcium: "20%",
    iron: "15%",
    ingredients:
      "Enriched wheat flour, tomato sauce, mozzarella cheese, pepperoni.",
    image: "/images/pizza.jpg",
    tip: "Limit processed meats like pepperoni. Try veggie toppings for extra nutrients!",
  },
  {
    name: "Apple",
    servingSize: "1 medium (182g)",
    calories: 95,
    fat: "0.3g",
    saturatedFat: "0g",
    cholesterol: "0mg",
    sodium: "2mg",
    carbohydrates: "25g",
    fiber: "4g",
    sugar: "19g",
    protein: "0.5g",
    vitaminC: "14%",
    calcium: "1%",
    iron: "1%",
    ingredients: "Just apple!",
    image: "/images/apple.jpg",
    tip: "Eating whole fruit provides fiber and nutrients missing in fruit juice.",
  },
];

const dailyFood = foods[Math.floor(Math.random() * foods.length)];

export default function Page() {
  const [guess, setGuess] = useState("");
  const [guesses, setGuesses] = useState<string[]>([]);
  const [hintLevel, setHintLevel] = useState(0);
  const [won, setWon] = useState(false);

  const handleGuess = () => {
    if (!guess.trim()) return;

    setGuesses([...guesses, guess]);
    if (guess.toLowerCase() === dailyFood.name.toLowerCase()) {
      setWon(true);
    } else if (hintLevel < 8) {
      setHintLevel(hintLevel + 1);
    }
    setGuess("");
  };

  // helper: shows real value if unlocked, else "???"
  const show = (level: number, text: string) =>
    won || hintLevel >= level ? text : "???";

  const renderNutritionLabel = () => (
    <div className="bg-white border-2 border-black p-4 w-72 font-sans shadow-md">
      <h2 className="text-xl font-extrabold border-b-4 border-black mb-2">
        Nutrition Facts
      </h2>

      <p>Serving Size {show(1, dailyFood.servingSize)}</p>
      <p>Calories {show(1, dailyFood.calories.toString())}</p>
      <hr className="border-black my-1" />

      <p>
        Total Fat {show(2, dailyFood.fat)} | Saturated{" "}
        {show(2, dailyFood.saturatedFat)}
      </p>

      <p>
        Cholesterol {show(3, dailyFood.cholesterol)} | Sodium{" "}
        {show(3, dailyFood.sodium)}
      </p>

      <p>
        Carbs {show(4, dailyFood.carbohydrates)} | Fiber{" "}
        {show(4, dailyFood.fiber)} | Sugar {show(4, dailyFood.sugar)}
      </p>

      <p>Protein {show(5, dailyFood.protein)}</p>

      <p>
        Vitamin C {show(6, dailyFood.vitaminC)}, Calcium{" "}
        {show(6, dailyFood.calcium)}, Iron {show(6, dailyFood.iron)}
      </p>

      <div>
        <h3 className="font-bold mt-2">Ingredients:</h3>
        <p className="text-sm">{show(7, dailyFood.ingredients)}</p>
      </div>

      <div className="mt-2">
        {won || hintLevel >= 8 ? (
          <img
            src={dailyFood.image}
            alt={dailyFood.name}
            className="w-full rounded border"
          />
        ) : (
          <div className="w-full h-24 border bg-gray-200 flex items-center justify-center text-gray-400">
            Image locked
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 space-y-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold">Daily Nutrition Game</h1>

      {renderNutritionLabel()}

      {!won ? (
        <div className="mt-4">
          <input
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Your guess..."
            className="border p-2 rounded mr-2"
          />
          <button
            onClick={handleGuess}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Guess
          </button>
        </div>
      ) : (
        <p className="mt-4 font-bold text-green-600">
          🎉 Correct! It’s {dailyFood.name}.
        </p>
      )}

      <div className="mt-4 text-sm text-gray-600">
        Guesses: {guesses.join(", ")}
      </div>

      {(won || hintLevel === 8) && (
        <div className="mt-4 p-3 border-t border-gray-400 text-sm text-gray-700 bg-gray-50 rounded w-72">
          <b>Healthy Choice Tip:</b> {dailyFood.tip}
        </div>
      )}
    </div>
  );
}
