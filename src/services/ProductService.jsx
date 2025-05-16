import axios from "axios";

const API_URL = "http://localhost:8090/getapi/product/createproduct";
const API_URL_GET = "http://localhost:8090/getapi/product/products";
const API_URL_UPDATE = "http://localhost:8090/getapi/product/updateproduct";
const API_URL_DELET = "http://localhost:8090/getapi/product/deleteProduct";


export const getProducts = () => axios.get(API_URL_GET);

export const createProduct = (product) => axios.post(API_URL, product);

export const updateProduct = (id, product) =>
  axios.put(`${API_URL_UPDATE}/${id}`, product);

export const deleteProduct = (id) => axios.delete(`${API_URL_DELET}/${id}`);
