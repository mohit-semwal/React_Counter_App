import { useState } from "react";

function Counter({id,remove}) {
  const [count, setCount] = useState(0)

  let increaseBtn = ()=> setCount(prev => prev+1);
  let decreaseBtn = ()=> setCount(prev => prev-1);
  let resetBtn = ()=> setCount(0);

  let removeCounter = ()=> remove(id);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center">
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">Counter:- {id}</h2>
      <p className="text-4xl font-bold mb-4">{count}</p>
      <div className="flex gap-3 mb-4">
        <button
        onClick={increaseBtn}
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
        >
          +
        </button>
        <button
        onClick={decreaseBtn}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          -
        </button>
        <button
        onClick={resetBtn}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 transition"
        >
          Reset
        </button>
      </div>
      <button
      onClick={removeCounter}
        className="text-sm text-red-600 hover:underline"
      >
        Remove Counter
      </button>
    </div>
  );
}

export default Counter;
