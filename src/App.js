import React, { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./services/ProductService";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null); // for edit

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await getProducts();
      setProducts(response.data); // response.data should be an array
    } catch (error) {
      console.error("Failed to load products", error);
    }
  };

  const addProduct = async (product) => {
    //await createProduct(product);
    if (product.id) {
      await updateProduct(product.id, product);
    } else {
      await createProduct(product);
    }
    setSelectedProduct(null);
    loadProducts();
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };
  const incrementQuantity = async (id) => {
    const product = products.find((p) => p.id === id);
    if (product) {
      const updatedProduct = {
        ...product,
        quantity: String(parseInt(product.quantity) + 1),
      };
      await updateProduct(id, updatedProduct);
      loadProducts();
    }
  };
  
  const decrementQuantity = async (id) => {
    const product = products.find((p) => p.id === id);
    if (product) {
      const newQty = parseInt(product.quantity) - 1;
      if (newQty <= 0) {
        await deleteProduct(id); // delete if quantity is 0 or below
      } else {
        const updatedProduct = {
          ...product,
          quantity: String(newQty),
        };
        await updateProduct(id, updatedProduct);
      }
      loadProducts();
    }
  };
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Product Maintenance</h1>
      <ProductForm onSubmit={addProduct} selectedProduct={selectedProduct}/>
      <h2 className="text-xl font-semibold mt-6 mb-2">Product List</h2>
      
      {/* ✅ Pass products to ProductList */}
      <ProductList 
          products={products} 
          onEdit={handleEdit}
          onDelete={handleDelete}
          onIncrement={incrementQuantity}
          onDecrement={decrementQuantity}
      />
    </div>
  );
}

export default App;
