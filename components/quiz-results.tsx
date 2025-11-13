"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

export function QuizResults({ results, onRetake, onHome }) {
  if (!results) return null

  const { score, totalQuestions, category, difficulty, percentage } = results

  const data = [
    { name: "Correct", value: score, fill: "var(--color-accent)" },
    { name: "Incorrect", value: totalQuestions - score, fill: "var(--color-muted)" },
  ]

  const barData = [
    { name: "Score", value: percentage },
    { name: "Remaining", value: 100 - percentage },
  ]

  const getPerformanceLevel = () => {
    if (percentage >= 90) return { label: "Outstanding!", color: "text-accent" }
    if (percentage >= 75) return { label: "Great Job!", color: "text-primary" }
    if (percentage >= 60) return { label: "Good Effort!", color: "text-secondary" }
    return { label: "Keep Practicing!", color: "text-muted-foreground" }
  }

  const performance = getPerformanceLevel()

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Quiz Complete!</h1>
          <p className={`text-3xl font-bold ${performance.color}`}>{performance.label}</p>
        </div>

        {/* Score Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-card rounded-lg p-6 border border-border text-center">
            <p className="text-muted-foreground text-sm mb-2">Category</p>
            <h3 className="text-2xl font-bold text-foreground capitalize">{category}</h3>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border text-center">
            <p className="text-muted-foreground text-sm mb-2">Difficulty</p>
            <h3 className="text-2xl font-bold text-foreground capitalize">{difficulty}</h3>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border text-center">
            <p className="text-muted-foreground text-sm mb-2">Accuracy</p>
            <h3 className="text-2xl font-bold text-primary">{percentage}%</h3>
          </div>
        </div>

        {/* Score Display */}
        <div className="bg-card rounded-lg p-8 border border-border mb-12">
          <div className="text-center mb-8">
            <div className="inline-block">
              <div className="text-6xl font-bold text-primary">
                {score}/{totalQuestions}
              </div>
              <p className="text-muted-foreground mt-2">Correct Answers</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pie Chart */}
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} answers`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Bar dataKey="value" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Performance Feedback */}
        <div className="bg-primary/5 rounded-lg p-6 border border-primary/20 mb-12">
          <h3 className="font-semibold text-foreground mb-2">Summary</h3>
          <p className="text-muted-foreground">
            You answered{" "}
            <span className="font-semibold text-primary">
              {score} out of {totalQuestions}
            </span>{" "}
            questions correctly in the <span className="capitalize font-semibold">{category}</span> quiz at{" "}
            <span className="capitalize font-semibold">{difficulty}</span> difficulty level.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={onRetake}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-all active:scale-95"
          >
            Try Another Quiz
          </button>
          <button
            onClick={onHome}
            className="bg-card hover:bg-muted border border-border text-foreground px-6 py-3 rounded-lg font-semibold transition-all active:scale-95"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}
