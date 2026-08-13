import { useMutation, useQuery } from "@tanstack/react-query";
import { addToCart, api } from "../api";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import z, { minLength } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export function Products() {
  const navigate = useNavigate();
  const products = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const r = await api.get("/products");
      return r.data;
    },
  });

  function productClicked(name: string) {
    navigate("/product?" + new URLSearchParams({ name: name }).toString());
  }

  return (
    <div className="grid grid-cols-4 gap-4">
      {products.data &&
        products.data.map((p) => (
          <div
            className="cursor-pointer rounded-md border p-4"
            key={p.id}
            onClick={() => productClicked(p.name)}
          >
            <p className="font-bold">{p.name}</p>
          </div>
        ))}
    </div>
  );
}

export function Product() {
  const user_id = useSelector((s) => s.auth.user_id);
  const [searchParams, setSearchParams] = useSearchParams();
  const name = searchParams.get("name");
  const product = useQuery({
    queryKey: ["product", name],
    queryFn: async () => {
      const r = await api.get(
        "/products/product?" + new URLSearchParams({ name: name }).toString()
      );
      return r.data;
    },
  });
  const p = product.data;
  const addToCartFn = useMutation({
    mutationKey: ["productadd", name],
    mutationFn: async () => {
      return await addToCart(user_id, p.product_id);
    },
  });
  return (
    <div className="flex flex-col">
      {p && (
        <div className="rounded-md border p-4">
          <p className="font-bold">{p.name}</p>
          <p>product_id: {p.product_id}</p>
          <p>description: {p.description}</p>
          <p>price: {p.price}</p>
          <p>quantity: {p.quantity}</p>
          <p>thumbnail: {p.thumbnail}</p>
          <p>images: {p.images}</p>
          <p>brand: {p.brand}</p>
          <p>category: {p.category}</p>
          <p>subcategory: {p.subcategory}</p>
          <p>rating: {p.rating}</p>
          <p>reviewCount: {p.reviewCount}</p>
          <p>color: {p.color}</p>
          <p>storage: {p.storage}</p>
          <p>ram: {p.ram}</p>
          <p>operatingSystem: {p.operatingSystem}</p>
          <p>inStock: {p.inStock}</p>
        </div>
      )}
      <Button onClick={() => addToCartFn.mutate()}>Add to Cart</Button>
      <Button>Buy now</Button>
    </div>
  );
}

function ErrorMsg({ msg }) {
  return <p className="text-sm text-destructive">{msg}</p>;
}

export function AddProduct() {
  const {
    register,
    getValues,
    trigger,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    resolver: zodResolver(
      z.object({
        name: z.string().min(4, "Min 4"),
        description: z.string().min(4, "Min 4"),
        price: z.number().min(0, "Min 0"),
        quantity: z.number().min(1, "Min 1"),
        brand: z.string(),
        category: z.string(),
        subcategory: z.string(),
        rating: z.string(),
        reviewCount: z.number(),
        color: z.string(),
        storage: z.string(),
        ram: z.string(),
        operatingSystem: z.string(),
        inStock: z.string(),
      })
    ),
    defaultValues: {
      quantity: 1,
      name: "Test Product",
      price: 1,
      inStock: "Yes",
    },
  });

  const addClicked = async () => {
    const valid = await trigger();
    console.log(valid, errors, getValues());
  };
  return (
    <div className="flex flex-col">
      <Input {...register("name")} type="text" placeholder="name" />
      <ErrorMsg msg={errors?.name?.message} />
      <Input
        {...register("description")}
        type="text"
        placeholder="description"
      />
      <Input {...register("price")} type="number" placeholder="price" />
      <ErrorMsg msg={errors?.price?.message} />

      <Input {...register("quantity")} type="number" placeholder="quantity" />
      <ErrorMsg msg={errors?.quantity?.message} />
      {/* <Input type="text" placeholder="thumbnail" /> */}
      {/* <Input type="text" placeholder="images" /> */}

      <Input {...register("brand")} type="text" placeholder="brand" />
      <Input {...register("category")} type="text" placeholder="category" />
      <Input
        {...register("subcategory")}
        type="text"
        placeholder="subcategory"
      />
      <Input {...register("rating")} type="text" placeholder="rating" />
      <Input
        {...register("reviewCount")}
        type="text"
        placeholder="reviewCount"
      />
      <Input {...register("color")} type="text" placeholder="color" />
      <Input {...register("storage")} type="text" placeholder="storage" />
      <Input {...register("ram")} type="text" placeholder="ram" />
      <Input
        {...register("operatingSystem")}
        type="text"
        placeholder="operatingSystem"
      />
      <select defaultValue={""}>
        <option disabled value="">
          In Stock
        </option>
        <option value={"Yes"}>Yes</option>
        <option value={"No"}>No</option>
      </select>
      <ErrorMsg msg={errors?.inStock?.message} />
      {/* <Input type="text" placeholder="inStock" /> */}
      <Button onClick={addClicked}>Add</Button>
      <input type="file" accept="" />
    </div>
  );
}
