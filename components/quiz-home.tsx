"use client"

export function QuizHome({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">Quiz Master</h1>
          <p className="text-xl text-muted-foreground">
            Test your knowledge across multiple categories and difficulty levels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
          <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
            <div className="text-4xl mb-2">📚</div>
            <h3 className="font-semibold text-foreground">Multiple Categories</h3>
            <p className="text-sm text-muted-foreground mt-1">Science, History, Technology & More</p>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
            <div className="text-4xl mb-2">⏱️</div>
            <h3 className="font-semibold text-foreground">Timed Challenges</h3>
            <p className="text-sm text-muted-foreground mt-1">Race against the clock</p>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
            <div className="text-4xl mb-2">📊</div>
            <h3 className="font-semibold text-foreground">Detailed Results</h3>
            <p className="text-sm text-muted-foreground mt-1">Track your progress</p>
          </div>
        </div>

        <button
          onClick={onStart}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:shadow-lg active:scale-95"
        >
          Start Quiz Now
        </button>

        <p className="text-sm text-muted-foreground">Ready to challenge yourself?</p>
      </div>
    </div>
  )
}
