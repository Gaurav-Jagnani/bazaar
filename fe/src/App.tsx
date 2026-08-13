import { Products, Product, AddProduct } from "./components/product";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { store } from "./store";
import { Home, Plus, User, Truck } from "lucide-react";
import { Input } from "./components/input";
import { useEffect } from "react";
import { Orders } from "./components/orders";
import { Switch } from "./components/Switch";
const queryClient = new QueryClient();
export default function App() {
  useEffect(() => {
    document.body.classList.add("dark");
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <div>
          <BrowserRouter>
            <div className="flex items-center justify-between px-8 py-4 shadow">
              <Link to={"/"}>{<Home />}</Link>
              <Link to={"/addProduct"}>{<Plus />}</Link>
              <Input placeholder="Search..." />
              <Link to={"/orders"}>{<Truck />}</Link>
              <Link to={"/"}>{<User />}</Link>
              <Switch />
            </div>
            <div className="m-8">
              <Routes>
                <Route path="/" element={<Products />}></Route>
                <Route path="/product" element={<Product />}></Route>
                <Route path="/" element={<Products />}></Route>
                <Route path="/orders" element={<Orders />}></Route>
                <Route path="/addProduct" element={<AddProduct />}></Route>
              </Routes>
            </div>
          </BrowserRouter>
        </div>
      </Provider>
    </QueryClientProvider>
  );
}
