import { Link } from "react-router-dom";
import { formatDate } from "../utils/event";
import EventStatus from "./EventStatus";
import RegistrationButton from "./RegistrationButton";

export default function EventCard({ event, onChange }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
      <EventStatus event={event} />
      <h2 className="mt-3 text-lg font-semibold break-words">
        <Link to={`/events/${event.id}`} className="hover:text-teal-800 hover:underline">
          {event.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-slate-600">{formatDate(event.date)}</p>
      <p className="text-sm break-words text-slate-600">{event.location}</p>
      <p className="mt-4 mb-4 text-sm">
        Seats: {event.registeredSeats} / {event.totalSeats}
        <br />
        <strong className="font-semibold">Available: {event.availableSeats}</strong>
      </p>
      <div className="mt-auto">
        <RegistrationButton event={event} onChange={onChange} />
      </div>
    </article>
  );
}