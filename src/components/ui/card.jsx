export function Card({ className = "", ...props }) {
  return (
    <div
      className={`rounded-sm border-2 border-indigo-200 bg-white text-indigo-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 ${className}`}
      {...props}
    />
  );
}
