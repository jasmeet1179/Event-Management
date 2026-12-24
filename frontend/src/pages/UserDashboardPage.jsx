import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import EventCard from "../components/EventCard";
import StatCard from "../components/StatCard";
import { useApi } from "../hooks/useApi";
import { getMyEvents } from "../services/event.service";
import { hasStarted } from "../utils/event";

function EventSection({ title, events, emptyText, onChange }) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {events.length === 0 && <p className="text-slate-600">{emptyText}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} onChange={onChange} />
        ))}
      </div>
    </section>
  );
}

export default function UserDashboardPage() {
  const { data, error, loading, reload } = useApi(getMyEvents);

  const events = (data?.events ?? []).map((event) => ({ ...event, isRegistered: true }));
  const isUpcoming = (event) => event.status === "active" && !hasStarted(event);
  const upcoming = events.filter(isUpcoming);
  const others = events.filter((event) => !isUpcoming(event));

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">My events</h1>
      <Alert>{error}</Alert>
      {loading && <p className="text-slate-600">Loading your events...</p>}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:max-w-md">
            <StatCard label="Registered events" value={events.length} />
            <StatCard label="Upcoming events" value={upcoming.length} />
          </div>
          <EventSection
            title="Upcoming"
            events={upcoming}
            emptyText="You have no upcoming events."
            onChange={reload}
          />
          <Link to="/events" className="block w-fit font-medium text-teal-800 underline">
            Find more events
          </Link>
          {others.length > 0 && (
            <EventSection title="Past and cancelled" events={others} onChange={reload} />
          )}
        </>
      )}
    </div>
  );
}