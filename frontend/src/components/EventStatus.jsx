import { getEventStatus } from "../utils/event";

const styles = {
  Open: "bg-green-100 text-green-800",
  Full: "bg-amber-100 text-amber-900",
  Started: "bg-slate-200 text-slate-700",
  Cancelled: "bg-red-100 text-red-800",
};

export default function EventStatus({ event }) {
  const status = getEventStatus(event);

  return (
    <div className="flex shrink-0 flex-wrap gap-2 text-xs font-medium">
      <span className={`rounded-full px-2.5 py-1 ${styles[status]}`}>{status}</span>
      {event.isRegistered && (
        <span className="rounded-full bg-teal-100 px-2.5 py-1 text-teal-900">Registered</span>
      )}
    </div>
  );
}