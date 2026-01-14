import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setPriorityFilter,
  setStatusFilter,
  fetchTickets,
} from "../features/tickets/ticketsSlice";
import { Trash2 } from "lucide-react";

export default function TicketTable() {
  const dispatch = useDispatch();
  const { tickets, filterPriority, filterStatus, loading, error } = useSelector(
    (state) => state.tickets
  );

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    dispatch(fetchTickets());
  }, [dispatch]);

  const filteredTickets = tickets.filter((ticket) => {
    const priorityMatch =
      filterPriority === "All" || ticket.priority === filterPriority;
    const statusMatch =
      filterStatus === "All" || ticket.status === filterStatus;
    return priorityMatch && statusMatch;
  });

  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/tickets/${ticketId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        alert("Ticket status updated successfully!");
        dispatch(fetchTickets());
      } else {
        const data = await res.json();
        alert(data.message || "Failed to update ticket");
      }
    } catch (error) {
      console.error(error);
      alert("Error updating ticket");
    }
  };

  const handleDeleteTicket = async (ticketId) => {
    if (!window.confirm("Are you sure you want to delete this ticket?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/tickets/${ticketId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      if (res.ok) {
        alert("Ticket deleted successfully!");
        dispatch(fetchTickets());
      } else {
        const data = await res.json();
        alert(data.message || "Failed to delete ticket");
      }
    } catch (error) {
      console.error(error);
      alert("Error deleting ticket");
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800 border border-red-200 dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/20";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border border-yellow-200 dark:bg-yellow-500/10 dark:text-yellow-300 dark:border-yellow-500/20";
      case "Low":
        return "bg-green-100 text-green-800 border border-green-200 dark:bg-green-500/10 dark:text-green-300 dark:border-green-500/20";
      default:
        return "";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Open":
        return "bg-blue-100 text-blue-800 border border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20";
      case "In Progress":
        return "bg-purple-100 text-purple-800 border border-purple-200 dark:bg-purple-500/10 dark:text-purple-300 dark:border-purple-500/20";
      case "Closed":
      case "Resolved":
        return "bg-green-100 text-green-800 border border-green-200 dark:bg-green-500/10 dark:text-green-300 dark:border-green-500/20";
      default:
        return "";
    }
  };

  if (loading) return <p className="text-center py-6">Loading tickets...</p>;
  if (error)
    return (
      <p className="text-center py-6 text-red-500">
        Error loading tickets: {error}
      </p>
    );

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Filters */}
      <div className="p-6 border-b border-border flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label className="text-sm font-medium text-foreground block mb-2">
            Priority
          </label>
          <select
            value={filterPriority}
            onChange={(e) => dispatch(setPriorityFilter(e.target.value))}
            className="w-full rounded-lg px-3 py-2 text-sm border border-border
                       bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 
                       dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600
                       hover:border-blue-400 transition-colors"
          >
            <option>All</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="text-sm font-medium text-foreground block mb-2">
            Status
          </label>
          <select
            value={filterStatus}
            onChange={(e) => dispatch(setStatusFilter(e.target.value))}
            className="w-full rounded-lg px-3 py-2 text-sm border border-border
                       bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 
                       dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600
                       hover:border-blue-400 transition-colors"
          >
            <option>All</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Closed</option>
            <option>Resolved</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                Ticket ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                Created By
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                Created At
              </th>
              {user?.role === "admin" && (
                <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((ticket, index) => (
              <tr
                key={ticket._id}
                className={`border-b border-border hover:bg-muted/50 transition-colors ${
                  index % 2 === 0 ? "bg-background" : "bg-muted/20"
                }`}
              >
                <td className="px-6 py-4 text-sm font-medium text-blue-500">
                  {ticket._id}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {ticket.title}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                      ticket.priority
                    )}`}
                  >
                    {ticket.priority}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      ticket.status
                    )}`}
                  >
                    {ticket.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {ticket.createdBy?.name || "N/A"}
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {new Date(ticket.createdAt).toLocaleString()}
                </td>

                {user?.role === "admin" && (
                  <td className="px-6 py-4 text-sm flex items-center gap-3">
                    <select
                      value={ticket.status}
                      onChange={(e) =>
                        handleStatusChange(ticket._id, e.target.value)
                      }
                      className="border-none rounded-lg px-3 py-1.5 text-sm font-medium
                                 bg-white text-gray-900 hover:border-blue-500 
                                 dark:bg-gray-900 dark:text-gray-100
                                 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    >
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                      <option>Closed</option>
                    </select>

                    <button
                      onClick={() => handleDeleteTicket(ticket._id)}
                      className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 focus:outline-none border-none"
                      title="Delete Ticket"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTickets.length === 0 && (
          <p className="text-center py-6 text-muted-foreground">
            No tickets found.
          </p>
        )}
      </div>
    </div>
  );
}
