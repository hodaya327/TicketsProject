
import { useState } from "react";
import { PRIORITIES } from "../constants/ticketOptions";

function TicketForm({ onTicketCreated, onClose }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        const trimmedTitle = title.trim();
        const trimmedDescription = description.trim();
        if (!trimmedTitle || !trimmedDescription) {
            setError("Title and description cannot be empty.");
            return;
        }

        try {
            setIsSubmitting(true);
            setError(null);
            await onTicketCreated({
                title: trimmedTitle,
                description: trimmedDescription,
                priority
            });

            setTitle("");
            setDescription("");
            setPriority("Medium");
            onClose();
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form className="ticket-form" onSubmit={handleSubmit}>
            <h2>Create New Ticket</h2>

            <label>Title</label>
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                minLength={2}
                maxLength={100}
            />

            <label>Description</label>
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                minLength={2}
                maxLength={1000}
            />

            <label>Priority</label>
            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {error && <p>{error}</p>}
            <div className="form-actions">
                <button type="button" onClick={onClose}>Cancel</button>
                <button type="submit" className="primary-btn" disabled={isSubmitting}>
                    Create Ticket
                </button>
            </div>
        </form>
    );
}

export default TicketForm;