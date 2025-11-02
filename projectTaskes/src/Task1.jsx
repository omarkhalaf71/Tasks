import React, { useState } from "react";

const Task1 = () => {
  const [inputValue, setInputValue] = useState({
    incomeValue: "",
    outcomeValue: "",
  });
  const [totle, setTotle] = useState([]);

  const handleTotleButton = () => {
    if (inputValue.incomeValue<= 0|| !inputValue.outcomeValue||!inputValue.incomeValue  ){
        alert("incomeValue is not currect")
        return;
    } 
    const result = Number(inputValue.incomeValue) - Number(inputValue.outcomeValue);
    setTotle([...totle, { ...inputValue, total: result }]);
    setInputValue({ incomeValue: "", outcomeValue: "" });
  };

  return (
    <div className="min-h-screen bg-linear-to-r from-gray-900 via-blue-900 to-gray-800 flex flex-col items-center justify-center p-6 text-white">
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6"> Income & Outcome Tracker</h1>

        <div className="flex flex-col space-y-4">
          <div>
            <label className="block mb-1 text-gray-300">Income</label>
            <input
              value={inputValue.incomeValue}
              onChange={(e) =>
                setInputValue({ ...inputValue, incomeValue: e.target.value })
              }
              type="number"
              placeholder="Enter income..."
              className="w-full px-3 py-2 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Outcome</label>
            <input
              value={inputValue.outcomeValue}
              onChange={(e) =>
                setInputValue({ ...inputValue, outcomeValue: e.target.value })
              }
              type="number"
              placeholder="Enter outcome..."
              className="w-full px-3 py-2 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button
            onClick={handleTotleButton}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 transition-all font-semibold py-2 rounded-lg shadow-md"
          >
            ➕ Add
          </button>
        </div>
      </div>

      {/* Results Section */}
      {totle.length > 0 && (
        <div className="mt-8 w-full max-w-md space-y-3">
          {totle.map((e, index) => (
            <div
              key={index}
              className="bg-gray-700 p-4 rounded-xl shadow-lg flex justify-between items-center"
            >
              <div>
                <p>Income: <span className="font-semibold text-green-400">{e.incomeValue}</span></p>
                <p>Outcome: <span className="font-semibold text-red-400">{e.outcomeValue}</span></p>
              </div>
              <div className="text-lg font-bold text-yellow-300">
                Total: {e.total}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Task1;
