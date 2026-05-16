import { useState } from "react";

function App() {
  const [open, setopen] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-slate-950">

        {/* Navbar */}
        <div className="flex items-center justify-between h-14 bg-slate-900 text-white px-6 shadow-lg">
          
          <div className="font-bold text-2xl cursor-pointer">
            Logo
          </div>

          {/* desktop ko lagi */}
          <div className="hidden sm:flex gap-6 font-medium">
            <span className="cursor-pointer hover:text-blue-400 transition-colors duration-200">
              Home
            </span>

            <span className="cursor-pointer hover:text-blue-400 transition-colors duration-200">
              About
            </span>

            <span className="cursor-pointer hover:text-blue-400 transition-colors duration-200">
              Contact
            </span>
          </div>

          {/* mobile button */}
          <button
            className="bg-slate-800 text-white px-4 py-2 rounded cursor-pointer sm:hidden hover:bg-slate-700 transition-all duration-200"
            onClick={() => setopen(!open)}
          >
            ☰
          </button>
        </div>

        {/* mobile ko lagi */}
        {open && (
          <div className="sm:hidden flex flex-col bg-slate-800 text-white p-4 gap-3 text-center transition-all duration-300">
            <span className="cursor-pointer hover:text-blue-400">
              Home
            </span>

            <span className="cursor-pointer hover:text-blue-400">
              About
            </span>

            <span className="cursor-pointer hover:text-blue-400">
              Contact
            </span>
          </div>
        )}

        {/* heading */}
        <h1 className="text-white text-4xl font-bold text-center py-8">
          Our Features
        </h1>

        {/* grid section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 text-white text-center font-semibold text-2xl sm:text-lg">

          <div className="bg-slate-500 p-6 rounded shadow-lg hover:bg-slate-600 hover:scale-105 hover:shadow-2xl transition-all duration-200 cursor-pointer">
            Feature One
          </div>

          <div className="bg-slate-500 p-6 rounded shadow-lg hover:bg-slate-600 hover:scale-105 hover:shadow-2xl transition-all duration-200 cursor-pointer">
            Feature Two
          </div>

          <div className="bg-slate-500 p-6 rounded shadow-lg hover:bg-slate-600 hover:scale-105 hover:shadow-2xl transition-all duration-200 cursor-pointer">
            Feature Three
          </div>

          <div className="bg-slate-500 p-6 rounded shadow-lg hover:bg-slate-600 hover:scale-105 hover:shadow-2xl transition-all duration-200 cursor-pointer">
            Feature Four
          </div>

          <div className="bg-slate-500 p-6 rounded shadow-lg hover:bg-slate-600 hover:scale-105 hover:shadow-2xl transition-all duration-200 cursor-pointer">
            Feature Five
          </div>

          <div className="bg-slate-500 p-6 rounded shadow-lg hover:bg-slate-600 hover:scale-105 hover:shadow-2xl transition-all duration-200 cursor-pointer">
            Feature Six
          </div>

        </div>
      </div>
    </>
  );
}

export default App;