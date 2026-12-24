import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import EventStatus from "../components/EventStatus";
import RegistrationButton from "../components/RegistrationButton";
import { useApi } from "../hooks/useApi";
import { getEvent } from "../services/event.service";
import { formatDate } from "../utils/event";

export default function EventDetailsPage() {
  const { id } = useParams();
  const loadEvent = useCallback(() => getEvent(id), [id]);
  const { data, error, loading, reload } = useApi(loadEvent);
  const event = data?.event;

  const details = event && [
    ["Date and time", formatDate(event.date)],
    ["Location", event.location],
    ["Total seats", event.totalSeats],
    ["Registered seats", event.registeredSeats],
    ["Available seats", event.availableSeats],
  ];

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <Link to="/events" className="text-sm font-medium text-teal-800 underline">
        Back to events
      </Link>
      <Alert>{error}</Alert>
      {loading && <p className="text-slate-600">Loading event...</p>}

      {event && (
        <article className="rounded-xl border border-slate-200 bg-white p-6">
          <EventStatus event={event} />
          <h1 className="mt-3 text-2xl font-semibold break-words">{event.title}</h1>
          <p className="mt-2 break-words whitespace-pre-line text-slate-700">{event.description}</p>
          <dl className="my-6 divide-y divide-slate-200 border-y border-slate-200">
            {details.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2">
                <dt className="text-slate-600">{label}</dt>
                <dd className="min-w-0 text-right font-medium break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <RegistrationButton event={event} onChange={reload} />
        </article>
      )}
    </div>
  );
}