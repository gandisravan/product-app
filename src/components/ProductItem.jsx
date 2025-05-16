import React from "react";

const ProductItem = ({ ProductObject, onIncrement, onDecrement }) => {
  return (
    <div className="flex justify-between items-center border p-3 rounded mb-2">
      <div>
        <strong>{ProductObject.name}</strong> (Qty: {ProductObject.quantity})
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onDecrement(ProductObject.id)}
          className="bg-red-500 text-white px-2 rounded"
        >
          -
        </button>
        <button
          onClick={() => onIncrement(ProductObject.id)}
          className="bg-green-500 text-white px-2 rounded"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default ProductItem;
