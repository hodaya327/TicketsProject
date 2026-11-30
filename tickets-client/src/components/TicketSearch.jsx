
function TicketSearch({ searchText, onSearchChange }) {
    return (
        <div>
            <input
                type="text"
                placeholder="Search tickets by title..."
                value={searchText}
                onChange={(e) => onSearchChange(e.target.value)}
            />
        </div>
    );
}

export default TicketSearch;
