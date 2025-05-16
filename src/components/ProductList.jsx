import React from "react";
const ProductList = ({ products, onEdit, onDelete, onIncrement, onDecrement }) => {
  if (!products.length) return <p>No products available.</p>;

  return (
    <ul className="space-y-2">
      {products.map((product) => (
        <li
          key={product.id}
          className="flex justify-between items-center border-b py-2"
        >
          <div>
            <strong>{product.productName}</strong> - Quantity:{" "}
            {product.quantity}
          </div>
          <div className="flex items-center space-x-2">
          <button
              onClick={() => onDecrement(product.id)}
              className="bg-gray-300 px-2 py-1 rounded"
            >
              -
            </button>
          <button
              onClick={() => onIncrement(product.id)}
              className="bg-gray-300 px-2 py-1 rounded"
            >
              +
            </button>
            <button
              onClick={() => onEdit(product)}
              className="bg-yellow-400 px-2 py-1 rounded mr-2"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(product.id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProductList;
