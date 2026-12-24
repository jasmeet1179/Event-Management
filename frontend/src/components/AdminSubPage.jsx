import { Link } from "react-router-dom";

export default function AdminSubPage({ title, children }) {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <Link to="/admin" className="text-sm font-medium text-teal-800 underline">
        Back to dashboard
      </Link>
      <h1 className="text-2xl font-semibold break-words">{title}</h1>
      {children}
    </div>
  );
}