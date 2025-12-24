import React from "react";

const questions = {
  oneMark: [
    { id: 1, question: "What does JSX stand for?" },
    { id: 2, question: "What symbol is used to embed JavaScript expressions inside JSX?" },
    { id: 3, question: "Can JSX be used directly in the browser without transpilation? (Yes/No)" },
    { id: 4, question: "How do you write a self-closing tag in JSX?" },
    { id: 5, question: "What is the file extension commonly used for JSX files?" },
  ],
  twoMark: [
    { id: 6, question: "Write a simple JSX code snippet to display 'Hello, World!' inside an <h1> tag." },
    { id: 7, question: "What will be the output of the following JSX code?\n\nconst element = <h1>{'Hello' + ' ' + 'JSX'}</h1>;" },
    { id: 8, question: "How do you add a CSS class to a JSX element? Give an example." },
    { id: 9, question: "Explain why `className` is used instead of `class` in JSX." },
    { id: 10, question: "What happens if you return multiple elements without wrapping them inside a parent element in JSX?" },
  ],
  fiveMark: [
    { id: 11, question: "Explain the key differences between JSX and HTML with examples." },
    { id: 12, question: "Write a JSX component called `UserCard` that takes `name` and `age` as props and displays them inside a `<div>`." },
    { id: 13, question: "What is the importance of Babel in JSX? Explain how JSX is converted into JavaScript." },
    { id: 14, question: "Write a functional component in JSX that renders a list of items from an array using the `.map()` function." },
    { id: 15, question: "How does JSX handle events? Write an example of a button click event handler in JSX." },
  ],
};

const Test = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>React JSX Test</h1>

      <h2>1-Mark Questions</h2>
      <ul>
        {questions.oneMark.map((q) => (
          <li key={q.id}>{q.question}</li>
        ))}
      </ul>

      <h2>2-Mark Questions</h2>
      <ul>
        {questions.twoMark.map((q) => (
          <li key={q.id}>{q.question}</li>
        ))}
      </ul>

      <h2>5-Mark Questions</h2>
      <ul>
        {questions.fiveMark.map((q) => (
          <li key={q.id}>{q.question}</li>
        ))}
      </ul>
    </div>
  );
};

export default Test;
