import { useContext, useEffect } from "react";
import Question from "./Question";
import { QuizContext } from "../contexts/quiz";
//import questionsBank from "../data";

const Quiz = () => {
  const [quizState, dispatch] = useContext(QuizContext);
  //const apiUrl = "https://opentdb.com/api.php?amount=7&category=9&difficulty=easy&type=multiple&encode=url3986";
  const apiUrl = "http://localhost:3010/questions";
    useEffect(() => {
      if (quizState.questions.length > 0 || quizState.error) {
        return;
      };
      
      try {
        fetch(apiUrl)
        .then((res) => {
            console.log("response", res.status);
            if (!res.ok)
              throw new Error(`HTTP error! Status: ${res.status}`);
            return res.json();
            }
          )
        .then((data) => {
          console.log("my api data", data);
          dispatch({ type: "LOADED_QUESTIONS", payload: data });
          //dispatch({ type: "LOADED_QUESTIONS", payload: questionsBank });
        })
        .catch((err) => {
          console.log("err", err.message);
          dispatch({ type: "SERVER_ERROR", payload: err.message });
        });
      }
      catch(error) {
        console.log("error occurred:", error.message);
        dispatch({ type: "SERVER_ERROR", payload: "error.message" });
      };

    });

  return (
    <div className="quiz">
          {quizState.error && (
            <div className="results">
              <div className="congratulations">Server error</div>
              <div className="results-info">
                <div>{quizState.error}</div>
              </div>
            </div>
          )}
          {quizState.showResults && (
            <div className="results">
              <div className="congratulations">Congratulations</div>
              <div className="results-info">
                <div>You have completed the quiz.</div>
                <div>
                  You've got {quizState.correctAnswersCount} of{" "}
                  {quizState.questions.length}
                </div>
              </div>
              <div
                className="next-button"
                onClick={() => dispatch({ type: "RESTART" })}
              >
                Restart
              </div>
            </div>
          )}
          {!quizState.showResults && quizState.questions.length > 0 && (
            <div>
              <div className="score">
                Question {quizState.currentQuestionIndex + 1}/
                {quizState.questions.length}
              </div>
              <Question />
              <div
                className="next-button"
                onClick={() => dispatch({ type: "NEXT_QUESTION" })}
              >
                Next question
              </div>
            </div>
          )}
        </div>
  );
};

export default Quiz;
