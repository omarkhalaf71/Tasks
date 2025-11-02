import React, { useState } from "react";

const Task2 = () => {
  const [inputValue, setInputValue] = useState({
    ProductName: "",
    productPrice: "",
    productDescount: "",
  });
  const [allProduct, setAllProduct] = useState([]);

  const handleDescountedButton = () => {
    if (!inputValue.ProductName || inputValue.productPrice<=0 || inputValue.productDescount>100||!inputValue.productDescount || !inputValue.productPrice) {
      alert("the input invaleded")
      return};

    // حساب الخصم الصحيح 👇
    const discountAmount =
      (Number(inputValue.productPrice) * Number(inputValue.productDescount)) / 100;
    const finalPrice = Number(inputValue.productPrice) - discountAmount;

    setAllProduct([...allProduct, { ...inputValue, Total: finalPrice.toFixed(2) }]);
    setInputValue({ ProductName: "", productPrice: "", productDescount: "" });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-800 flex flex-col items-center justify-center p-6 text-white">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-lg">
        <h1 className="text-2xl font-bold text-center mb-6">
          🛍️ Product Discount Calculator
        </h1>

        {/* Form Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-gray-300">Product Name</label>
            <input
              value={inputValue.ProductName}
              onChange={(e) =>
                setInputValue({ ...inputValue, ProductName: e.target.value })
              }
              type="text"
              placeholder="Enter product name..."
              className="w-full px-3 py-2 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-offset-2 outline-red-800 outline-2"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Product Price ($)</label>
            <input
              value={inputValue.productPrice}
              onChange={(e) =>
                setInputValue({ ...inputValue, productPrice: e.target.value })
              }
              type="number"
              placeholder="Enter price..."
              className="w-full px-3 py-2 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-300">Discount (%)</label>
            <input
              value={inputValue.productDescount}
              onChange={(e) =>
                setInputValue({ ...inputValue, productDescount: e.target.value })
              }
              type="number"
              placeholder="Enter discount..."
              className="w-full px-3 py-2 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button
            onClick={handleDescountedButton}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 transition-all font-semibold py-2 rounded-lg shadow-md"
          >
            ➕ Add Product
          </button>
        </div>
      </div>

      {/* Product List */}
      {allProduct.length > 0 && (
        <div className="mt-10 w-full max-w-2xl">
          <h2 className="text-xl font-bold mb-4 text-center text-yellow-300">
            🧾 Product List
          </h2>
          <div className="grid gap-4">
            {allProduct.map((product, index) => (
              <div
                key={index}
                className="bg-gray-700 p-5 rounded-xl shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {product.ProductName}
                  </h3>
                  <p className="text-gray-300">
                    Price:{" "}
                    <span className="font-semibold text-green-400">
                      ${product.productPrice}
                    </span>
                  </p>
                  <p className="text-gray-300">
                    Discount:{" "}
                    <span className="font-semibold text-red-400">
                      {product.productDescount}%
                    </span>
                  </p>
                </div>
                <div className="mt-2 sm:mt-0 text-lg font-bold text-yellow-300">
                  Final Price: ${product.Total}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Task2;
