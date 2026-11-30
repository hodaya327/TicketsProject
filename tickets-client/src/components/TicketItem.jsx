import { useState } from "react";
import { STATUSES } from "../constants/ticketOptions";

function TicketItem({ ticket, changeTicketStatus, removeTicket }) {
    const [showStatusOptions, setShowStatusOptions] = useState(false);

    const otherStatuses = STATUSES.filter(s => s !== ticket.status);

    const openDate = new Date(ticket.openDate).toLocaleString([], {
        dateStyle: "short",
        timeStyle: "short"
    });

    function handleStatusClick(status) {
        setShowStatusOptions(false);
        changeTicketStatus(ticket.id, status);
    }

    return (
        <div className="ticket-card">
            <h3>{ticket.title}</h3>
            <p className="description">{ticket.description}</p>

            <div className="ticket-meta">
                <span>
                    Priority: <span className={`priority-${ticket.priority}`}>{ticket.priority}</span>
                </span>
                <span>Opened: {openDate}</span>
            </div>

            <div className="ticket-actions">
                <span className="status-text">Status: <strong>{ticket.status}</strong></span>

                <button
                    className="status-btn"
                    onClick={() => setShowStatusOptions(!showStatusOptions)}
                >
                    {showStatusOptions ? "Cancel" : "Change status"}
                </button>

                {showStatusOptions && otherStatuses.map(s => (
                    <button key={s} onClick={() => handleStatusClick(s)}>
                        {s}
                    </button>
                ))}

                <button className="delete-btn" onClick={() => removeTicket(ticket.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TicketItem;