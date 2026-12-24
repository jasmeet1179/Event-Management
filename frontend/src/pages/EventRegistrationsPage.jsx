import { useCallback } from "react";
import { useParams } from "react-router-dom";
import AdminSubPage from "../components/AdminSubPage";
import Alert from "../components/Alert";
import { useApi } from "../hooks/useApi";
import { getEventRegistrations } from "../services/event.service";
import { formatDate } from "../utils/event";

export default function EventRegistrationsPage() {
  const { id } = useParams();
  const loadRegistrations = useCallback(() => getEventRegistrations(id), [id]);
  const { data, error, loading } = useApi(loadRegistrations);

  return (
    <AdminSubPage title={data ? `Registrations: ${data.event.title}` : "Registrations"}>
      <Alert>{error}</Alert>
      {loading && <p className="text-slate-600">Loading registrations...</p>}

      {data && (
        <>
          <p className="text-slate-600">
            {data.event.registeredSeats} of {data.event.totalSeats} seats taken
          </p>
          {data.registrations.length === 0 ? (
            <p className="text-slate-600">Nobody has registered yet.</p>
          ) : (
            <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {data.registrations.map((registration) => (
                <li
                  key={registration.id}
                  className="flex flex-wrap justify-between gap-x-4 gap-y-1 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium break-words">{registration.name}</p>
                    <p className="text-sm break-all text-slate-600">{registration.email}</p>
                  </div>
                  <p className="text-sm text-slate-600">{formatDate(registration.registeredAt)}</p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </AdminSubPage>
  );
}