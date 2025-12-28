// import { useReducer } from "react";

// const reducer = (state, action) => {
//   if (action === "inc") return state + 1;
//   if (action === "dec") return state - 1;
//   return state;
// };

// export default function App() {
//   const [count, dispatch] = useReducer(reducer, 0);

//   return (
//     <>
//       <h1>{count}</h1>
//       <button onClick={() => dispatch("inc")}>+</button>
//       <button onClick={() => dispatch("dec")}>-</button>
//     </>
//   );
// }



import { useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE":
      return state === "light" ? "dark" : "light";
    default:
      return state;
  }
};

export default function App() {
  const [theme, dispatch] = useReducer(reducer, "light");

  return (
    <div
      style={{
        padding: "20px",
        background: theme === "light" ? "#fff" : "#222",
        color: theme === "light" ? "#000" : "#fff",
        height: "100vh"
      }}
    >
      <h1>{theme.toUpperCase()} MODE</h1>

      <button onClick={() => dispatch({ type: "TOGGLE" })}>
        Toggle Theme
      </button>
    </div>
  );
}
