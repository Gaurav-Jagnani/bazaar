import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export function addToCart(user_id: number, product_id: number) {
  return api.post("/cart/add", { user_id, product_id });
}

export function fetchCart(user_id: number) {
  return api.get(`/cart?user_id=${user_id}`);
}
