import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import AdminEventRow from "../components/AdminEventRow";
import Alert from "../components/Alert";
import Pagination from "../components/Pagination";
import StatCard from "../components/StatCard";
import { useApi } from "../hooks/useApi";
import { getAdminStats, getEvents } from "../services/event.service";

export default function AdminDashboardPage() {
  const [page, setPage] = useState(1);
  const [actionError, setActionError] = useState("");

  const loadDashboard = useCallback(async () => {
    const [stats, list] = await Promise.all([
      getAdminStats(),
      getEvents({ sort: "date", order: "desc", limit: 10, page }),
    ]);
    return { stats, ...list };
  }, [page]);
  const { data, error, loading, reload } = useApi(loadDashboard);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Admin dashboard</h1>
        <Link
          to="/admin/events/new"
          className="rounded-lg bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800"
        >
          Create event
        </Link>
      </div>
      <Alert>{error || actionError}</Alert>
      {loading && <p className="text-slate-600">Loading dashboard...</p>}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Total events" value={data.stats.totalEvents} />
            <StatCard label="Active events" value={data.stats.activeEvents} />
            <StatCard label="Cancelled events" value={data.stats.cancelledEvents} />
            <StatCard label="Total registrations" value={data.stats.totalRegistrations} />
          </div>

          {data.events.length === 0 ? (
            <p className="text-slate-600">No events yet. Create your first event.</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="text-slate-600">
                  <tr>
                    {["Event", "Date", "Seats", "Status", "Actions"].map((heading) => (
                      <th key={heading} className="px-4 py-3 font-medium">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.events.map((event) => (
                    <AdminEventRow
                      key={event.id}
                      event={event}
                      onChange={reload}
                      onError={setActionError}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Pagination page={page} totalPages={data.pagination.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}