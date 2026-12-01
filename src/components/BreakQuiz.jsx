// bring in the useState hook from React
import { useState } from "react";

// the trivia questions, hosted on Open Trivia DB 
const SITE =
  "https://opentdb.com/api.php?amount=10&category=21&difficulty=easy&type=multiple&encode=url3986";

// turns one record from the API into a plain question object
function makeQuestion(record) {
  const answers = [...record.incorrect_answers, record.correct_answer];
  return {
    question: decodeURIComponent(record.question),
    correctAnswer: decodeURIComponent(record.correct_answer),
    answers: answers.map(decodeURIComponent),
  };
}

// defines the BreakQuiz component as a function
function BreakQuiz() {
  // state: the questions from the API, empty means the quiz has not started
  const [questions, setQuestions] = useState([]);
  // state: which question the user is on, one past the last means finished
  const [currentQuestion, setCurrentQuestion] = useState(0);
  // state: the answer the user picked, empty means none yet
  const [selectedAnswer, setSelectedAnswer] = useState("");
  // state: how many answers the user got right
  const [score, setScore] = useState(0);
  // state: are the questions still loading?
  const [loading, setLoading] = useState(false);
  // state: the error message, empty means no error
  const [error, setError] = useState("");

  // runs when the Start Quiz or Try Again button is clicked
  async function startQuiz() {
    setLoading(true);
    setError("");
    try {
      // asks the API for the questions
      const response = await fetch(SITE);
      // a bad status counts as a failure
      if (response.ok === false) {
        throw new Error("bad status " + response.status);
      }
      const data = await response.json();
      // the API uses a response code of 0 for success
      if (data.response_code !== 0) {
        throw new Error("bad response code " + data.response_code);
      }
      // stores the questions and resets the progress
      setQuestions(data.results.map(makeQuestion));
      setCurrentQuestion(0);
      setSelectedAnswer("");
      setScore(0);
    } catch (problem) {
      setError("Could not load questions. Please try again.");
    }
    setLoading(false);
  }

  // runs when an answer button is clicked
  function handleAnswer(answer) {
    // only one answer is allowed per question
    if (selectedAnswer !== "") {
      return;
    }
    setSelectedAnswer(answer);
    // adds one point when the answer is correct
    if (answer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  }

  // runs when the Next Question button is clicked
  function handleNextQuestion() {
    // going past the last question ends the quiz
    setCurrentQuestion(currentQuestion + 1);
    setSelectedAnswer("");
  }

  // the question on screen, empty before the start and after the end
  const questionData = questions[currentQuestion];
  // true once every question has been answered
  const finished = questions.length > 0 && questionData === undefined;

  // builds one button for the answers
  function makeAnswerButton(answer, index) {
    // runs when this button is clicked
    function handleClick() {
      handleAnswer(answer);
    }
    //checks to see if the answer is correct or incorrect and applies the appropriate class
    let answerClass = "quiz-answer";
    if (selectedAnswer !== "" && answer === questionData.correctAnswer) {
      answerClass = "quiz-answer correct";
    } else if (answer === selectedAnswer) {
      answerClass = "quiz-answer incorrect";
    }
    // key tells React which button is which
    return (
      <button
        key={index}
        className={answerClass}
        onClick={handleClick}
        //locks the buttons after something has been selected
        disabled={selectedAnswer !== ""}
      >
        {answer}
      </button>
    );
  }

  // gives the next button a label and changes it to "See Results" on the last question
  let nextLabel = "Next Question";
  if (currentQuestion === questions.length - 1) {
    nextLabel = "See Results";
  }
  // picks the text for the start button
  let startLabel = "Start Quiz";
  if (loading) {
    startLabel = "Loading...";
  }

  // returns one section that holds everything
  return (
    <section className="box break-quiz">
      <h2>Take a Break</h2>
      <p>Give your mind a quick reset with a trivia question.</p>
      {/* the start button only exists before the quiz begins */}
      {questions.length === 0 && (
        <button onClick={startQuiz} disabled={loading}>
          {startLabel}
        </button>
      )}
      {/* shows the error if the questions could not load */}
      {error !== "" && <p className="error-message">{error}</p>}
      {/* the question only exists while the quiz is running */}
      {questionData && (
        <div className="quiz-content">
          <p className="quiz-progress">
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <h3>{questionData.question}</h3>
          <div className="quiz-answers">
            {questionData.answers.map(makeAnswerButton)}
          </div>
          {/* the feedback and next button only exist after an answer is picked */}
          {selectedAnswer !== "" && (
            <div className="quiz-feedback">
              {selectedAnswer === questionData.correctAnswer && (
                <p>Correct! Nice work.</p>
              )}
              {selectedAnswer !== questionData.correctAnswer && (
                <p>Not quite. The correct answer was: {questionData.correctAnswer}</p>
              )}
              <button onClick={handleNextQuestion}>{nextLabel}</button>
            </div>
          )}
        </div>
      )}
      {/* the final score only exists once the quiz is finished */}
      {finished && (
        <div className="quiz-results">
          <h3>Quiz Complete!</h3>
          <p>
            You scored {score} out of {questions.length}.
          </p>
          <button onClick={startQuiz}>Try Again</button>
        </div>
      )}
    </section>
  );
}

// makes BreakQuiz available to Dashboard.jsx
export default BreakQuiz;