
import { useState, useEffect } from "react";
import { useTickets } from "../hooks/useTickets";
import TicketList from "./TicketList";
import TicketSearch from "./TicketSearch";
import TicketFilter from "./TicketFilter";
import TicketForm from "./TicketForm";

function Tickets() {
    const {
        tickets,
        loading,
        error,
        fetchTickets,
        changeTicketStatus,
        removeTicket,
        addTicket
    } = useTickets();

    const [searchText, setSearchText] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    useEffect(() => {
        fetchTickets(status, priority);
    }, [status, priority, fetchTickets]);

    const filteredTickets = tickets.filter(ticket =>
        ticket.title.toLowerCase().includes(searchText.trim().toLowerCase()) &&
        (!status || ticket.status === status) &&
        (!priority || ticket.priority === priority)
    );

    function showSuccess(message) {
        setSuccessMessage(message);
        setTimeout(() => setSuccessMessage(""), 3000);
    }

    async function handleCreate(ticketData) {
        await addTicket(ticketData);
        showSuccess("Ticket created successfully");
    }

    async function handleStatusChange(id, status) {
        const updated = await changeTicketStatus(id, status);
        if (updated) showSuccess("Status updated");
    }

    async function handleDelete(id) {
        if (!window.confirm("Are you sure you want to delete this ticket?")) return;

        const deleted = await removeTicket(id);
        if (deleted) showSuccess("Ticket deleted");
    }

    return (
        <div className="container">
            <div className="header">
                <h1>Tickets</h1>
                <button className="primary-btn" onClick={() => setShowForm(true)}>
                    + New Ticket
                </button>
            </div>
            <div className="toolbar">
                <TicketSearch
                    searchText={searchText}
                    onSearchChange={(value) => setSearchText(value)}
                />
                <TicketFilter
                    status={status}
                    priority={priority}
                    onStatusChange={(value) => setStatus(value)}
                    onPriorityChange={(value) => setPriority(value)}
                />
            </div>



            {error && <p className="error">Error: {error}</p>}
            {successMessage && <p className="success">{successMessage}</p>}

            {loading
                ? <p>Loading tickets...</p>
                : (
                    <TicketList
                        tickets={filteredTickets}
                        changeTicketStatus={handleStatusChange}
                        removeTicket={handleDelete}
                    />
                )
            }
            {showForm && (
                <div className="modal-backdrop" onClick={() => setShowForm(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <TicketForm
                            onTicketCreated={handleCreate}
                            onClose={() => setShowForm(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

export default Tickets;
