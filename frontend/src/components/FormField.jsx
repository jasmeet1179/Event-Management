import { useId } from "react";

const inputStyle =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-teal-700 focus:outline-2 focus:outline-teal-700/30";

export default function FormField({ label, as: Field = "input", error, ...props }) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <Field id={id} className={inputStyle} aria-invalid={Boolean(error)} {...props} />
      {error && <p className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}