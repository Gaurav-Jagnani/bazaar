export function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className={`rounded-md bg-primary px-2 py-1 text-primary-foreground ${props.className} hover:bg-primary/90`}
    >
      {children}
    </button>
  );
}
