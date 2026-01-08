import { useState } from "react"
import './input.css'

function App() {
  const [inc, setInc] = useState(0);
  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <h1 className="text-6xl font-bold">{inc}</h1>
        <div className="flex gap-2">
          <button className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setInc(inc + 1)}>+</button>
          <button className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setInc(inc - 1)}>-</button>
          <button className="px-6 py-3 bg-gray-500 text-white rounded hover:bg-gray-600" onClick={() => setInc(0)}>Reset</button>
        </div>
      </div>
    </>
  )
}

export default App