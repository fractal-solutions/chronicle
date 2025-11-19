
import { Database } from "bun:sqlite";
import { ARCHAIX_EVENTS } from "./data";

const db = new Database("chronicle.sqlite", { create: true });

// Create the events table
db.run(`
    CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date INTEGER NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        color TEXT NOT NULL,
        importance INTEGER NOT NULL,
        image TEXT
    )
`);

// Check if the table is empty
const count = db.query("SELECT COUNT(*) as count FROM events").get().count;

// If the table is empty, populate it with the default data
if (count === 0) {
    const insert = db.prepare("INSERT INTO events (date, title, description, color, importance) VALUES ($date, $title, $description, $color, $importance)");
    const insertEvents = db.transaction(events => {
        for (const event of events) {
            insert.run({
                $date: event.date,
                $title: event.title,
                $description: event.description,
                $color: event.color,
                $importance: event.importance
            });
        }
    });
    insertEvents(ARCHAIX_EVENTS);
}

export default db;
