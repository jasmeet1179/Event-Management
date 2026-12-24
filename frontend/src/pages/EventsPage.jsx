import { useCallback, useState } from "react";
import Alert from "../components/Alert";
import EventCard from "../components/EventCard";
import EventFilters from "../components/EventFilters";
import Pagination from "../components/Pagination";
import { useApi } from "../hooks/useApi";
import { useDebounce } from "../hooks/useDebounce";
import { getEvents } from "../services/event.service";

const initialFilters = {
  search: "",
  time: "upcoming",
  availability: "",
  status: "",
  sort: "date",
  order: "asc",
  page: 1,
};

export default function EventsPage() {
  const [filters, setFilters] = useState(initialFilters);
  const activeFilters = useDebounce(filters);
  const loadEvents = useCallback(() => getEvents(activeFilters), [activeFilters]);
  const { data, error, loading, reload } = useApi(loadEvents);

  const changeFilter = (name, value) => setFilters({ ...filters, page: 1, [name]: value });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Events</h1>
      <EventFilters filters={filters} onChange={changeFilter} />
      <Alert>{error}</Alert>
      {loading && <p className="text-slate-600">Loading events...</p>}

      {data && (
        <>
          {data.events.length === 0 && (
            <p className="text-slate-600">No events match your search and filters.</p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.events.map((event) => (
              <EventCard key={event.id} event={event} onChange={reload} />
            ))}
          </div>
          <Pagination
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            onChange={(page) => changeFilter("page", page)}
          />
        </>
      )}
    </div>
  );
}