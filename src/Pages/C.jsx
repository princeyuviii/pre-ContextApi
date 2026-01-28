import { useContext } from "react";
import { Global } from "../App";

export default function C() {
  const { count, dispatch } = useContext(Global);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md text-center space-y-4">
        <h2 className="text-2xl font-semibold">Inside C</h2>
        <h2 className="text-2xl font-semibold">Count: {count}</h2>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => dispatch({ type: "increment" })}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Increment
          </button>

          <button
            onClick={() => dispatch({ type: "decrement" })}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
}



