import React, { useEffect, useState } from "react";

const ProductForm = ({ onSubmit, selectedProduct }) => {
  const [product, setProduct] = useState({ productName: "", quantity: "1" });

  useEffect(() => {
    if (selectedProduct) {
      setProduct(selectedProduct);
    } else {
      setProduct({ productName: "", quantity: "1" });
    }
  }, [selectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(product);
    setProduct({ productName: "", quantity: "1" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        name="productName"
        placeholder="Product Name"
        value={product.productName}
        onChange={handleChange}
        className="border p-2 mr-2"
        required
      />
      <input
        name="quantity"
        type="number"
        min="0"
        value={product.quantity}
        onChange={handleChange}
        className="border p-2 mr-2"
        required
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-3 rounded"
      >
        {product.id ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default ProductForm;
