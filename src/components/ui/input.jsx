export function Input({ className = "", ...props }) {
  return (
    <input
      className={`w-full rounded-sm border-2 border-indigo-300 bg-white px-3 py-2 text-sm text-indigo-950 placeholder:text-indigo-300 focus:border-indigo-700 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-amber-400 ${className}`}
      {...props}
    />
  );
}
