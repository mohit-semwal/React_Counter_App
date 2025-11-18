import { useState } from 'react';
import Counter from './components/Counter';

function App() {
  const [counter, setCounter] = useState([1]);
let addCounter = ()=>{
 setCounter(prev => [...prev, prev[prev.length-1]+1])

}

let removeCounter = (id)=>{
setCounter(prev => prev.filter(value => value !== id))
}

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Multiple Counter App</h1>
      <button
      onClick={addCounter}
        className="mb-6 px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        Add Counter
      </button>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Example counters */}
        {counter.map((value) =>{
         return <Counter key={value} id={value} remove={removeCounter} />
})}
      </div>
    </div>
  );
}

export default App;
