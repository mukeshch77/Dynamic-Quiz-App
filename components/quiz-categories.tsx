"use client"

import { useState } from "react"

const CATEGORIES = [
  { id: "science", name: "Science", icon: "🔬", color: "from-blue-500 to-blue-600" },
  { id: "history", name: "History", icon: "📜", color: "from-amber-500 to-amber-600" },
  { id: "technology", name: "Technology", icon: "💻", color: "from-purple-500 to-purple-600" },
  { id: "geography", name: "Geography", icon: "🌍", color: "from-green-500 to-green-600" },
  { id: "sports", name: "Sports", icon: "⚽", color: "from-red-500 to-red-600" },
  { id: "literature", name: "Literature", icon: "📖", color: "from-pink-500 to-pink-600" },
]

const DIFFICULTIES = [
  { id: "easy", label: "Easy", timeLimit: 60 },
  { id: "medium", label: "Medium", timeLimit: 45 },
  { id: "hard", label: "Hard", timeLimit: 30 },
]

export function QuizCategories({ onSelectCategory }) {
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedDifficulty, setSelectedDifficulty] = useState("")

  const handleStart = () => {
    if (selectedCategory && selectedDifficulty) {
      onSelectCategory(selectedCategory, selectedDifficulty)
    }
  }

  return (
    <div className="min-h-screen px-4 py-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Choose Your Quiz</h1>
          <p className="text-lg text-muted-foreground">Select a category and difficulty level to begin</p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-6 rounded-lg border-2 transition-all text-left group ${
                  selectedCategory === category.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 bg-card"
                }`}
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-foreground text-lg">{category.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">10 questions</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Difficulty Level</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DIFFICULTIES.map((difficulty) => (
              <button
                key={difficulty.id}
                onClick={() => setSelectedDifficulty(difficulty.id)}
                className={`p-6 rounded-lg border-2 transition-all text-center ${
                  selectedDifficulty === difficulty.id
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/50 bg-card"
                }`}
              >
                <h3 className="font-semibold text-foreground text-lg">{difficulty.label}</h3>
                <p className="text-sm text-muted-foreground mt-2">{difficulty.timeLimit}s per question</p>
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleStart}
            disabled={!selectedCategory || !selectedDifficulty}
            className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${
              selectedCategory && selectedDifficulty
                ? "bg-primary hover:bg-primary/90 text-primary-foreground hover:shadow-lg active:scale-95"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            Start Quiz
          </button>
        </div>
      </div>
    </div>
  )
}
