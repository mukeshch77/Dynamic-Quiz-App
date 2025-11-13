"use client"

import { useState, useEffect } from "react"

const QUESTIONS_DB = {
  science: {
    easy: [
      {
        id: 1,
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correct: 2,
      },
      {
        id: 2,
        question: "What planet is closest to the Sun?",
        options: ["Venus", "Mercury", "Mars", "Earth"],
        correct: 1,
      },
      {
        id: 3,
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
        correct: 1,
      },
      {
        id: 4,
        question: "How many bones are in an adult human body?",
        options: ["186", "206", "226", "246"],
        correct: 1,
      },
      {
        id: 5,
        question: "What is the most abundant element in the universe?",
        options: ["Oxygen", "Helium", "Hydrogen", "Carbon"],
        correct: 2,
      },
    ],
    medium: [
      {
        id: 1,
        question: "What is the process by which plants convert sunlight into energy?",
        options: ["Respiration", "Photosynthesis", "Fermentation", "Oxidation"],
        correct: 1,
      },
      {
        id: 2,
        question: "Which organelle is responsible for protein synthesis?",
        options: ["Mitochondria", "Ribosome", "Lysosome", "Centrosome"],
        correct: 1,
      },
      {
        id: 3,
        question: "What is the SI unit of electrical current?",
        options: ["Volt", "Ampere", "Ohm", "Watt"],
        correct: 1,
      },
      {
        id: 4,
        question: "What is the name of the process where water changes into vapor?",
        options: ["Condensation", "Evaporation", "Sublimation", "Melting"],
        correct: 1,
      },
      {
        id: 5,
        question: "Which element has atomic number 1?",
        options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
        correct: 1,
      },
    ],
    hard: [
      {
        id: 1,
        question: "What is the phenomenon where light bends when entering a different medium called?",
        options: ["Reflection", "Refraction", "Diffraction", "Interference"],
        correct: 1,
      },
      {
        id: 2,
        question:
          "In quantum mechanics, what principle states that you cannot simultaneously know both position and velocity?",
        options: ["Pauli Exclusion", "Heisenberg's Uncertainty", "Planck Constant", "Bohr's Model"],
        correct: 1,
      },
      {
        id: 3,
        question: "What is the name of the theoretical boundary around a black hole?",
        options: ["Photon Sphere", "Event Horizon", "Singularity", "Accretion Disk"],
        correct: 1,
      },
      {
        id: 4,
        question: "Which enzyme is responsible for DNA replication?",
        options: ["DNA Ligase", "DNA Polymerase", "Helicase", "Primase"],
        correct: 1,
      },
      {
        id: 5,
        question: "What is the standard electrode potential measure called?",
        options: ["Redox Potential", "Standard Cell Potential", "EMF", "All of the above"],
        correct: 3,
      },
    ],
  },
  history: {
    easy: [
      {
        id: 1,
        question: "In which year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2,
      },
      {
        id: 2,
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
        correct: 1,
      },
      {
        id: 3,
        question: "Which ancient wonder is also known as the Colossus?",
        options: ["The Pyramid of Giza", "The Colossus of Rhodes", "The Lighthouse", "The Statue"],
        correct: 1,
      },
      {
        id: 4,
        question: "In what year did the Titanic sink?",
        options: ["1910", "1912", "1914", "1915"],
        correct: 1,
      },
      {
        id: 5,
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Leonardo da Vinci", "Michelangelo", "Raphael"],
        correct: 1,
      },
    ],
    medium: [
      {
        id: 1,
        question: "Which empire built the Great Wall of China?",
        options: ["Yuan Dynasty", "Ming Dynasty", "Qin Dynasty", "Song Dynasty"],
        correct: 1,
      },
      {
        id: 2,
        question: "In what year did the Berlin Wall fall?",
        options: ["1987", "1988", "1989", "1990"],
        correct: 2,
      },
      {
        id: 3,
        question: "Who was the longest-reigning British monarch before Elizabeth II?",
        options: ["George III", "Victoria", "Edward VII", "George V"],
        correct: 1,
      },
      {
        id: 4,
        question: "What was the main cause of the French Revolution?",
        options: ["Military defeat", "Economic crisis", "Foreign invasion", "Religious conflict"],
        correct: 1,
      },
      {
        id: 5,
        question: "Which treaty ended World War I?",
        options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Vienna", "Treaty of Westphalia"],
        correct: 1,
      },
    ],
    hard: [
      {
        id: 1,
        question: "Which ancient civilization built Machu Picchu?",
        options: ["Aztec", "Maya", "Inca", "Olmec"],
        correct: 2,
      },
      {
        id: 2,
        question: "What was the primary cause of the Fall of the Roman Empire?",
        options: ["Economic collapse", "Barbarian invasions", "Internal corruption", "All of the above"],
        correct: 3,
      },
      {
        id: 3,
        question: 'Which philosopher wrote "The Social Contract"?',
        options: ["Montesquieu", "Jean-Jacques Rousseau", "Voltaire", "Diderot"],
        correct: 1,
      },
      {
        id: 4,
        question: "In what year did the Ottoman Empire officially end?",
        options: ["1918", "1922", "1923", "1925"],
        correct: 2,
      },
      {
        id: 5,
        question: "Which battle is considered the turning point of the American Civil War?",
        options: ["Battle of Antietam", "Battle of Gettysburg", "First Battle of Bull Run", "Battle of Vicksburg"],
        correct: 1,
      },
    ],
  },
  technology: {
    easy: [
      {
        id: 1,
        question: "What does CPU stand for?",
        options: ["Central Power Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Usage"],
        correct: 1,
      },
      {
        id: 2,
        question: "What is the primary function of RAM?",
        options: ["Storage", "Processing", "Temporary memory", "Display"],
        correct: 2,
      },
      {
        id: 3,
        question: "Which company created the JavaScript programming language?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        correct: 1,
      },
      {
        id: 4,
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Markup Language",
          "Home Tool Markup Language",
          "Hyperlinks and Text Markup Language",
        ],
        correct: 0,
      },
      {
        id: 5,
        question: "Which year was the first iPhone released?",
        options: ["2005", "2006", "2007", "2008"],
        correct: 2,
      },
    ],
    medium: [
      {
        id: 1,
        question: "What is the time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        correct: 1,
      },
      {
        id: 2,
        question: "Which data structure uses LIFO principle?",
        options: ["Queue", "Stack", "Tree", "Graph"],
        correct: 1,
      },
      {
        id: 3,
        question: "What is the primary purpose of a database index?",
        options: ["Store data", "Encrypt data", "Retrieve data faster", "Compress data"],
        correct: 2,
      },
      {
        id: 4,
        question: "Which protocol is used for secure web communication?",
        options: ["HTTP", "HTTPS", "FTP", "SMTP"],
        correct: 1,
      },
      {
        id: 5,
        question: "What does API stand for?",
        options: [
          "Application Programming Interface",
          "Advanced Programming Interface",
          "Application Process Integration",
          "Advanced Process Interface",
        ],
        correct: 0,
      },
    ],
    hard: [
      {
        id: 1,
        question: "What is the space complexity of merge sort?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correct: 2,
      },
      {
        id: 2,
        question: "Which design pattern ensures only one instance of a class exists?",
        options: ["Factory", "Singleton", "Observer", "Strategy"],
        correct: 1,
      },
      {
        id: 3,
        question: "What is the purpose of a hash table collision resolution?",
        options: ["Delete duplicates", "Handle key conflicts", "Improve speed", "Reduce memory"],
        correct: 1,
      },
      {
        id: 4,
        question: "In cryptography, what does RSA stand for?",
        options: [
          "Random Secret Algorithm",
          "Rivest-Shamir-Adleman",
          "Real Security Authentication",
          "Routing Security Architecture",
        ],
        correct: 1,
      },
      {
        id: 5,
        question: "What is the main advantage of using microservices architecture?",
        options: ["Single point of failure", "Easier deployment and scaling", "Reduced latency", "Simpler codebase"],
        correct: 1,
      },
    ],
  },
  geography: {
    easy: [
      {
        id: 1,
        question: "What is the capital of France?",
        options: ["Lyon", "Marseille", "Paris", "Nice"],
        correct: 2,
      },
      {
        id: 2,
        question: "Which is the largest continent?",
        options: ["Africa", "Europe", "Asia", "North America"],
        correct: 2,
      },
      {
        id: 3,
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correct: 2,
      },
      {
        id: 4,
        question: "Which country is completely surrounded by water?",
        options: ["Japan", "Denmark", "New Zealand", "Iceland"],
        correct: 2,
      },
      {
        id: 5,
        question: "What is the longest river in the world?",
        options: ["Amazon", "Yangtze", "Nile", "Mississippi"],
        correct: 2,
      },
    ],
    medium: [
      {
        id: 1,
        question: "Which mountain range is the longest in the world?",
        options: ["Alps", "Himalayas", "Mid-Ocean Ridge System", "Rocky Mountains"],
        correct: 2,
      },
      {
        id: 2,
        question: "What is the capital of the largest South American country?",
        options: ["Lima", "Brasília", "Bogotá", "Caracas"],
        correct: 1,
      },
      {
        id: 3,
        question: "Which desert is the largest in the world?",
        options: ["Sahara", "Arabian", "Kalahari", "Antarctic"],
        correct: 3,
      },
      {
        id: 4,
        question: "What is the smallest country by land area?",
        options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
        correct: 2,
      },
      {
        id: 5,
        question: "Which ocean is the deepest?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3,
      },
    ],
    hard: [
      {
        id: 1,
        question: "What is the capital of the largest landlocked country by area?",
        options: ["Almaty", "Astana", "Bishkek", "Tashkent"],
        correct: 1,
      },
      {
        id: 2,
        question: "Which country has the most time zones?",
        options: ["Russia", "France", "USA", "China"],
        correct: 1,
      },
      {
        id: 3,
        question: "What is the lowest point on Earth's surface?",
        options: ["Lake Baikal", "Dead Sea", "Mariana Trench", "Challenger Deep"],
        correct: 3,
      },
      {
        id: 4,
        question: "Which country straddles Europe and Asia?",
        options: ["Russia", "Turkey", "Georgia", "All of the above"],
        correct: 3,
      },
      {
        id: 5,
        question: "What is the highest waterfall in the world by total drop?",
        options: ["Niagara Falls", "Angel Falls", "Victoria Falls", "Inga Falls"],
        correct: 1,
      },
    ],
  },
  sports: {
    easy: [
      {
        id: 1,
        question: "How many players are on a basketball team?",
        options: ["9", "10", "11", "5"],
        correct: 3,
      },
      {
        id: 2,
        question: "In tennis, what is the term for a score of zero?",
        options: ["Zero", "Null", "Love", "Goose egg"],
        correct: 2,
      },
      {
        id: 3,
        question: "How many innings are in a baseball game?",
        options: ["7", "8", "9", "10"],
        correct: 2,
      },
      {
        id: 4,
        question: "What is the maximum break in snooker?",
        options: ["100", "125", "147", "180"],
        correct: 2,
      },
      {
        id: 5,
        question: "In golf, what is the term for one stroke under par?",
        options: ["Eagle", "Birdie", "Bogey", "Ace"],
        correct: 1,
      },
    ],
    medium: [
      {
        id: 1,
        question: "Which country has won the most FIFA World Cups?",
        options: ["Germany", "France", "Brazil", "Argentina"],
        correct: 2,
      },
      {
        id: 2,
        question: "In which year was the first modern Olympic Games held?",
        options: ["1896", "1900", "1904", "1908"],
        correct: 0,
      },
      {
        id: 3,
        question: "How many points is a touchdown worth in American football?",
        options: ["3", "6", "7", "10"],
        correct: 1,
      },
      {
        id: 4,
        question: "What is the fastest recorded serve in professional tennis?",
        options: ["150 mph", "160 mph", "170 mph", "180 mph"],
        correct: 1,
      },
      {
        id: 5,
        question: "How many players are in a cricket batting pair?",
        options: ["1", "2", "3", "4"],
        correct: 1,
      },
    ],
    hard: [
      {
        id: 1,
        question: "What is the name of the governing body for international tennis?",
        options: ["ITF", "ITTF", "ATP", "WTA"],
        correct: 0,
      },
      {
        id: 2,
        question: "In boxing, how many weight classes are recognized by the WBC?",
        options: ["15", "17", "19", "21"],
        correct: 2,
      },
      {
        id: 3,
        question: "What is the regulation distance of an Olympic marathon?",
        options: ["40 km", "41.195 km", "42.195 km", "43 km"],
        correct: 2,
      },
      {
        id: 4,
        question: "Which Formula 1 driver has the most career wins?",
        options: ["Michael Schumacher", "Ayrton Senna", "Lewis Hamilton", "Juan Manuel Fangio"],
        correct: 2,
      },
      {
        id: 5,
        question: "What is the term for a perfect 10-pin bowling strike?",
        options: ["Perfect", "Strike", "Turkey", "None of the above"],
        correct: 2,
      },
    ],
  },
  literature: {
    easy: [
      {
        id: 1,
        question: 'Who wrote "Romeo and Juliet"?',
        options: ["Jane Austen", "William Shakespeare", "Charles Dickens", "Oscar Wilde"],
        correct: 1,
      },
      {
        id: 2,
        question: "What is the first Harry Potter book?",
        options: ["Chamber of Secrets", "Prisoner of Azkaban", "Philosopher's Stone", "Goblet of Fire"],
        correct: 2,
      },
      {
        id: 3,
        question: 'Who wrote "1984"?',
        options: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "J.K. Rowling"],
        correct: 0,
      },
      {
        id: 4,
        question: 'What is the main character\'s name in "To Kill a Mockingbird"?',
        options: ["Atticus Finch", "Scout Finch", "Tom Robinson", "Boo Radley"],
        correct: 1,
      },
      {
        id: 5,
        question: 'Who wrote "The Great Gatsby"?',
        options: ["Ernest Hemingway", "F. Scott Fitzgerald", "John Steinbeck", "Mark Twain"],
        correct: 1,
      },
    ],
    medium: [
      {
        id: 1,
        question: 'What is the title of the first book in "A Song of Ice and Fire"?',
        options: ["A Storm of Swords", "A Game of Thrones", "A Clash of Kings", "A Feast for Crows"],
        correct: 1,
      },
      {
        id: 2,
        question: 'Who wrote "The Catcher in the Rye"?',
        options: ["F. Scott Fitzgerald", "J.D. Salinger", "Holden Caulfield", "Ernest Hemingway"],
        correct: 1,
      },
      {
        id: 3,
        question: 'What is the name of the narrator in "The Great Gatsby"?',
        options: ["Tom Buchanan", "Nick Carraway", "Daisy Buchanan", "Gatsby"],
        correct: 1,
      },
      {
        id: 4,
        question: 'Who wrote "Jane Eyre"?',
        options: ["Emily Brontë", "Charlotte Brontë", "Anne Brontë", "George Eliot"],
        correct: 1,
      },
      {
        id: 5,
        question: 'What is the famous opening line of "It was the best of times"?',
        options: ["Great Expectations", "A Tale of Two Cities", "David Copperfield", "Oliver Twist"],
        correct: 1,
      },
    ],
    hard: [
      {
        id: 1,
        question: 'Who wrote "One Hundred Years of Solitude"?',
        options: ["Jorge Luis Borges", "Gabriel García Márquez", "Pablo Neruda", "Miguel Ángel Asturias"],
        correct: 1,
      },
      {
        id: 2,
        question: 'What is the stream of consciousness technique called in Joyce\'s "Ulysses"?',
        options: ["Free verse", "Interior monologue", "Soliloquy", "Dramatic monologue"],
        correct: 1,
      },
      {
        id: 3,
        question: 'Who wrote "The Brothers Karamazov"?',
        options: ["Leo Tolstoy", "Fyodor Dostoevsky", "Anton Chekhov", "Ivan Turgenev"],
        correct: 1,
      },
      {
        id: 4,
        question: 'What is the name of the fantasy world in "The Lord of the Rings"?',
        options: ["Avalon", "Middle-earth", "Narnia", "Earthsea"],
        correct: 1,
      },
      {
        id: 5,
        question: 'Who wrote "Invisible Man"?',
        options: ["James Baldwin", "Ralph Ellison", "Richard Wright", "Langston Hughes"],
        correct: 1,
      },
    ],
  },
}

export function QuizInterface({ category, difficulty, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [quizStarted, setQuizStarted] = useState(false)

  const questions = QUESTIONS_DB[category]?.[difficulty] || []
  const currentQ = questions[currentQuestion]
  const questionTime = difficulty === "easy" ? 60 : difficulty === "medium" ? 45 : 30

  useEffect(() => {
    if (!quizStarted) {
      setTimeLeft(questionTime)
      setQuizStarted(true)
    }
  }, [])

  useEffect(() => {
    if (timeLeft <= 0 && answered === false) {
      handleTimeUp()
      return
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeLeft, answered])

  const handleTimeUp = () => {
    setAnswered(true)
    setSelectedAnswer(null)
  }

  const handleSelectAnswer = (index) => {
    if (!answered) {
      setSelectedAnswer(index)
      setAnswered(true)

      if (index === currentQ.correct) {
        setScore(score + 1)
      }
    }
  }

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setAnswered(false)
      setTimeLeft(questionTime)
    } else {
      onComplete({
        score,
        totalQuestions: questions.length,
        category,
        difficulty,
        percentage: Math.round((score / questions.length) * 100),
      })
    }
  }

  if (!currentQ) return null

  const isCorrect = selectedAnswer === currentQ.correct
  const timePercentage = (timeLeft / questionTime) * 100

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground capitalize">
              {category} - {difficulty}
            </h2>
            <span className="text-sm font-medium text-muted-foreground">
              Question {currentQuestion + 1}/{questions.length}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Timer */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="absolute inset-0 transform -rotate-90" width="128" height="128">
              <circle cx="64" cy="64" r="60" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted" />
              <circle
                cx="64"
                cy="64"
                r="60"
                fill="none"
                stroke={timeLeft <= 10 ? "currentColor" : "currentColor"}
                strokeWidth="2"
                strokeDasharray={`${(timePercentage / 100) * 2 * Math.PI * 60} ${2 * Math.PI * 60}`}
                className={timeLeft <= 10 ? "text-destructive" : "text-primary"}
                style={{ transition: "stroke-dasharray 1s linear" }}
              />
            </svg>
            <div className="text-center">
              <div className={`text-3xl font-bold ${timeLeft <= 10 ? "text-destructive" : "text-foreground"}`}>
                {timeLeft}s
              </div>
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-6 leading-tight">{currentQ.question}</h3>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                disabled={answered}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all font-medium ${
                  answered
                    ? index === currentQ.correct
                      ? "border-accent bg-accent/10 text-foreground"
                      : index === selectedAnswer
                        ? "border-destructive bg-destructive/10 text-foreground"
                        : "border-border bg-card text-muted-foreground cursor-not-allowed"
                    : selectedAnswer === index
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-card hover:border-primary/50 hover:bg-card/50"
                }`}
              >
                <span className="flex items-center">
                  <span className="inline-block w-6 h-6 rounded-full border-2 border-current mr-3 flex items-center justify-center text-sm">
                    {answered && index === currentQ.correct && "✓"}
                    {answered && index === selectedAnswer && index !== currentQ.correct && "✗"}
                  </span>
                  {option}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        {answered && (
          <div
            className={`p-4 rounded-lg mb-8 ${isCorrect ? "bg-accent/10 text-accent" : "bg-destructive/10 text-destructive"}`}
          >
            <p className="font-semibold">{isCorrect ? "Correct!" : "Incorrect!"}</p>
            <p className="text-sm mt-1">
              {isCorrect ? "Great job!" : `The correct answer is: ${currentQ.options[currentQ.correct]}`}
            </p>
          </div>
        )}

        {/* Next Button */}
        {answered && (
          <div className="flex justify-center">
            <button
              onClick={handleNext}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all active:scale-95"
            >
              {currentQuestion + 1 === questions.length ? "See Results" : "Next Question"}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
