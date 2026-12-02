export function Button({ className = "", variant = "default", ...props }) {
  const variants = {
    default:
      "bg-indigo-700 text-white hover:bg-indigo-800 dark:bg-amber-400 dark:text-slate-900 dark:hover:bg-amber-300",
    outline:
      "border-2 border-indigo-700 text-indigo-800 hover:bg-indigo-100 dark:border-amber-400 dark:text-amber-300 dark:hover:bg-slate-800",
  };
  return (
    <button
      className={`cursor-pointer rounded-sm px-3 py-1.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:focus:ring-offset-slate-950 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
