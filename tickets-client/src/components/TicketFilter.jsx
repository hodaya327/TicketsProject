import { STATUSES, PRIORITIES } from "../constants/ticketOptions";
function TicketFilter({
    status,
    priority,
    onStatusChange,
    onPriorityChange
}) {
    return (
        <div>
            <select
                value={status}
                onChange={(e) => onStatusChange(e.target.value)}
            >
                <option value="">All statuses</option>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select
                value={priority}
                onChange={(e) => onPriorityChange(e.target.value)}
            >
                <option value="">All priorities</option>
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>

        </div>
    );
}

export default TicketFilter;
