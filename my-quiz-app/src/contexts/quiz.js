import { createContext, useReducer } from "react";
//import questionsBank from "../data";
import { shuffleAnswers } from "../helpers";
//import { normalizeQuestions } from "../helpers";

const initialState = {
  currentQuestionIndex: 0,
  //questions: questionsBank,
  questions: [],
  showResults: false,
  //answers: shuffleAnswers(questionsBank[0]),
  answers: [],
  currentAnswer: "",
  correctAnswersCount: 0,
  error: false,
  error_message:'',
};

const reducer = (state, action) => {
  if (action.type === "LOADED_QUESTIONS") {
          return {
            ...state,
            questions: action.payload,
            answers: shuffleAnswers(action.payload[0]),
          };
    }
    if (action.type === "SERVER_ERROR") {
      return {
        ...state,
        error: true,
        error_message: action.payload,
      };
    }
  
  if (action.type === "SELECT_ANSWER") {
      const correctAnswersCount =
        action.payload ===
        state.questions[state.currentQuestionIndex].correct_answer
          ? state.correctAnswersCount + 1
          : state.correctAnswersCount;
      return {
        ...state,
        currentAnswer: action.payload,
        correctAnswersCount,
      };
    }  
  switch (action.type) {
    case "NEXT_QUESTION": {
      const showResults =
        state.currentQuestionIndex === state.questions.length - 1;
      const currentQuestionIndex = showResults
        ? state.currentQuestionIndex
        : state.currentQuestionIndex + 1;
      const answers = showResults
        ? []
        : shuffleAnswers(state.questions[currentQuestionIndex]);
      return {
        ...state,
        currentQuestionIndex,
        showResults,
        answers,
        currentAnswer: "",
      };
    }
    case "RESTART": {
      return initialState;
    }
    
    
    default: {
      return state;
    }
  }
};


export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const value = useReducer(reducer, initialState);
  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};
