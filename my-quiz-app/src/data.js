const data = [
  {
    question: "What does CSS stand for?",
    incorrect_answers: [
      "Computer Style Sheets",
      "Creative Style Sheets",
      "Colorful Style Sheets",
    ],
    correct_answer: "Cascading Style Sheets",
  },

  {
    question:
      "Where in an HTML document is the correct place to refer to an external style sheet?",
    incorrect_answers: [
      "In the <body> section",
      "At the end of the document",
      "You can't refer to an external style sheet",
    ],
    correct_answer: "In the <head> section",
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    incorrect_answers: ["<script>", "<headStyle>", "<css>"],
    correct_answer: "<style>",
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    incorrect_answers: ["class", "font", "styles"],
    correct_answer: "style",
  },
  {
    question: "Which is the correct CSS syntax?",
    incorrect_answers: [
      "{body:color=black;}",
      "{body;color:black;}",
      "body:color=black;",
    ],
    correct_answer: "body {color: black;}",
  },
  {
    question: "How do you insert a comment in a CSS file?",
    incorrect_answers: [
      "' this is a comment",
      "// this is a comment",
      "// this is a comment //",
    ],
    correct_answer: "/* this is a comment */",
  },
  {
    question: "Which property is used to change the background color?",
    incorrect_answers: ["color", "bgcolor", "bgColor"],
    correct_answer: "background-color",
  },
  {
    question: "How do you add a background color for all <h1> elements?",
    incorrect_answers: [
      "all.h1 {background-color:#FFFFFF;}",
      "h1.setAll {background-color:#FFFFFF;}",
      "h1.all {background-color:#FFFFFF;}",
    ],
    correct_answer: "h1 {background-color:#FFFFFF;}",
  },
];

export default data;
