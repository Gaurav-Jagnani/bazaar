import { useQuery } from "@tanstack/react-query";
import { Button } from "./button";
import { fetchCart } from "../api";
import { useSelector } from "react-redux";
export function Cart() {
  const user_id = useSelector((s) => s.auth.user_id);
  const cart = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const r = await fetchCart(user_id);
      return r.data;
    },
  });
  return (
    <div>
      <div className="flex flex-col gap-4">
        {cart.data &&
          cart.data.map((x) => (
            <div key={x.product_id} className="flex justify-between">
              <p>{x.name}</p>
              <p className="rounded-md bg-foreground px-2 py-1 font-semibold text-background">
                {x.quantity}
              </p>
            </div>
          ))}
        <Button>Pay</Button>
      </div>
    </div>
  );
}
