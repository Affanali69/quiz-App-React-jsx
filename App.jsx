import { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

function App() {
  let [quiz, setQuiz] = useState([])
  let [index, setIndex] = useState(0)
  let [options, setOptions] = useState([])
  let [selectedOption, setSelectedOption] = useState(null)
  let [score, setScore] = useState(0)
  let [showResult, setShowResult] = useState(false)

  useEffect(() => {
    getDataFromAPI()
  }, [])

  function getDataFromAPI() {
    fetch('https://the-trivia-api.com/v2/questions')
      .then(data => data.json())
      .then(value => {
        setQuiz(value)
        let allOptions = shuffle([value[0].correctAnswer, ...value[0].incorrectAnswers])
        setOptions(allOptions)
      })
      .catch(err => console.log(err))
  }

  function shuffle(array) {
    let currentIndex = array.length;
    while (currentIndex !== 0) {
      let randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
    return array
  }

  function handleOptionClick(opt) {
    setSelectedOption(opt)
  }

  function nextQuestion() {
    if (selectedOption === quiz[index].correctAnswer) {
      setScore(score + 1)
    }

    if (index < quiz.length - 1) {
      let newIndex = index + 1
      setIndex(newIndex)
      let allOptions = shuffle([quiz[newIndex].correctAnswer, ...quiz[newIndex].incorrectAnswers])
      setOptions(allOptions)
      setSelectedOption(null)
    } else {
      setShowResult(true)
    }
  }

  if (!quiz.length) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <img
          src="https://static.wixstatic.com/media/68315b_30dbad1140034a3da3c59278654e1655~mv2.gif"
          width="200px"
          alt="loading"
        />
      </div>
    )
  }

  if (showResult) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-dark text-white">
        <div className="card shadow-lg p-5 text-center bg-gradient rounded-4 quiz-card">
          <h1 className="mb-3">🎉 Quiz Finished!</h1>
          <h2>Your Score: <span className="text-success">{score}</span> / {quiz.length}</h2>
          <button className="btn btn-primary mt-4" onClick={() => window.location.reload()}>
            Restart Quiz
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-5 text-center rounded-4 quiz-card">
        <h1 className="mb-3 fw-bold text-primary">Quiz App</h1>
        <h5 className="mb-4">{quiz[index].question.text}</h5>

        <div className="d-grid gap-3">
          {options.map((opt, i) => (
            <button
              key={i}
              className={`btn btn-lg ${selectedOption === opt ? "btn-info shadow-lg" : "btn-outline-dark"}`}
              onClick={() => handleOptionClick(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        <br />
        <button
          onClick={nextQuestion}
          disabled={!selectedOption}
          className="btn btn-success btn-lg mt-3 shadow-sm"
        >
          {index === quiz.length - 1 ? "Finish" : "Next →"}
        </button>
      </div>
    </div>
  )
}

export default App
