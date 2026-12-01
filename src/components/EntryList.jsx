function EntryList({ entries, onDeleteEntry }) {

  return (

    <div className="box entry-box">
      <h2>Recent Entries</h2>

      {entries.length === 0 ? (
        <p className="empty-message">
          No entries yet, log your first one!
        </p>
      ) : (
        <div className="entry-list">
          {entries.map((entry) => (
            <div className="entry-item" key={entry.id}>
              <strong>
                {new Date(entry.date + "T00:00:00").toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric" }
                )}
              </strong>

              <span>Sleep: {entry.sleep}h</span>
              <span>Study: {entry.study}h</span>
              <span>{entry.subject}</span>
              <button
                onClick={() => onDeleteEntry(entry.id)}
                aria-label="Delete entry"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

}
export default EntryList;
