import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const Task3 = () => {
  const [inputValue, setInputValue] = useState("");
  const [allFeedBack, setAllFeedBack] = useState([]);
  const [isEditing, setIsEditing] = useState(null);

  const handleFeedbackAdded = () => {
    if (!inputValue.trim()) return;

    if (isEditing) {
      const updated = allFeedBack.map((feed) =>
        feed.id === isEditing ? { ...feed, inputValue } : feed
      );
      setAllFeedBack(updated);
      setIsEditing(null);
      setInputValue("");
    } else {
      setAllFeedBack([...allFeedBack, { inputValue, id: uuidv4() }]);
      setInputValue("");
    }
  };

  const handleDeleteButton = (id) => {
    const updated = allFeedBack.filter((f) => f.id !== id);
    setAllFeedBack(updated);
  };

  const handleEditButton = (feed) => {
    setIsEditing(feed.id);
    setInputValue(feed.inputValue);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-gray-900 to-gray-800 text-white py-10">
      <div className="bg-gray-800 shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-700">
        <h2 className="text-2xl font-semibold text-center mb-6 text-blue-400">
          💬 Add Your Feedback
        </h2>

        <div className="flex gap-2 mb-6">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            type="text"
            placeholder="Write your feedback..."
            className="flex-1 px-4 py-2 rounded-xl bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
          />
          <button
            onClick={handleFeedbackAdded}
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
              isEditing
                ? "bg-orange-500 hover:bg-orange-600"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isEditing ? "Update" : "Add"}
          </button>
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {allFeedBack.length === 0 ? (
            <p className="text-center text-gray-400">No feedback yet...</p>
          ) : (
            allFeedBack.map((f) => (
              <div
                key={f.id}
                className="bg-gray-700 rounded-xl p-4 flex justify-between items-center shadow-md hover:shadow-lg transition-all"
              >
                <p className="text-lg">{f.inputValue}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditButton(f)}
                    className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded-lg text-sm font-medium text-white transition-all"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteButton(f.id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm font-medium text-white transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Task3;
