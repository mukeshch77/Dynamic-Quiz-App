"use client"

import { useState } from "react"
import { QuizHome } from "@/components/quiz-home"
import { QuizCategories } from "@/components/quiz-categories"
import { QuizInterface } from "@/components/quiz-interface"
import { QuizResults } from "@/components/quiz-results"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState("home")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedDifficulty, setSelectedDifficulty] = useState("")
  const [quizResults, setQuizResults] = useState(null)

  const handleStartQuiz = () => {
    setCurrentScreen("categories")
  }

  const handleSelectCategory = (category, difficulty) => {
    setSelectedCategory(category)
    setSelectedDifficulty(difficulty)
    setCurrentScreen("quiz")
  }

  const handleQuizComplete = (results) => {
    setQuizResults(results)
    setCurrentScreen("results")
  }

  const handleRetakeQuiz = () => {
    setCurrentScreen("categories")
  }

  const handleBackHome = () => {
    setCurrentScreen("home")
    setSelectedCategory("")
    setSelectedDifficulty("")
    setQuizResults(null)
  }

  return (
    <main className="min-h-screen bg-background">
      {currentScreen === "home" && <QuizHome onStart={handleStartQuiz} />}
      {currentScreen === "categories" && <QuizCategories onSelectCategory={handleSelectCategory} />}
      {currentScreen === "quiz" && (
        <QuizInterface category={selectedCategory} difficulty={selectedDifficulty} onComplete={handleQuizComplete} />
      )}
      {currentScreen === "results" && (
        <QuizResults results={quizResults} onRetake={handleRetakeQuiz} onHome={handleBackHome} />
      )}
    </main>
  )
}
