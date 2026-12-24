export const formatDate = (date) =>
  new Date(date).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" });

export const hasStarted = (event) => new Date(event.date) <= new Date();

export const getEventStatus = (event) => {
  if (event.status === "cancelled") return "Cancelled";
  if (hasStarted(event)) return "Started";
  if (event.availableSeats === 0) return "Full";
  return "Open";
};

export const toInputDate = (date) => {
  const local = new Date(date);
  local.setMinutes(local.getMinutes() - local.getTimezoneOffset());
  return local.toISOString().slice(0, 16);
};