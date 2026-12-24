import { useAuth } from "../hooks/useAuth";
import FormField from "./FormField";

export default function EventFilters({ filters, onChange }) {
  const { user } = useAuth();
  const field = (name) => ({
    name,
    value: filters[name],
    onChange: (e) => onChange(name, e.target.value),
  });

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <FormField label="Search" type="search" placeholder="Event name" {...field("search")} />
      <FormField label="Time" as="select" {...field("time")}>
        <option value="upcoming">Upcoming</option>
        <option value="past">Past</option>
        <option value="">All</option>
      </FormField>
      <FormField label="Seats" as="select" {...field("availability")}>
        <option value="">All</option>
        <option value="available">Available</option>
        <option value="full">Full</option>
      </FormField>
      <FormField label="Sort by" as="select" {...field("sort")}>
        <option value="date">Date</option>
        <option value="name">Name</option>
        <option value="seats">Available seats</option>
      </FormField>
      <FormField label="Order" as="select" {...field("order")}>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </FormField>
      {user.role === "admin" && (
        <FormField label="Status" as="select" {...field("status")}>
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="cancelled">Cancelled</option>
        </FormField>
      )}
    </div>
  );
}