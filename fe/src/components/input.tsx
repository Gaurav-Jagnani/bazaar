export function Input({ className, ...props }) {
  return (
    <input
      {...props}
      className={`appearance-none rounded-md border-border px-2 py-1 outline-none active:ring-1 ${className}`}
    />
  );
}
