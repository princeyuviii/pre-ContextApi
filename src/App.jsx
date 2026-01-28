import { useReducer, createContext } from "react";
import A from "./Pages/A.jsx";

export const Global = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
}

export default function App() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <Global.Provider value={{ count, dispatch }}>
      <A />
    </Global.Provider>
  );
}
