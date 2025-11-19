import { serve } from "bun";
import db from "./db";
import index from "./index.html";

const server = serve({
  port: 3001,
  routes: {
    "/events": {
        GET: () => {
            const events = db.query("SELECT * FROM events").all();
            return new Response(JSON.stringify(events), {
                headers: { "Content-Type": "application/json" },
            });
        },
        POST: async req => {
            console.log("Attempting to add event via POST /events");
            try {
                const { date, title, description, color, importance, image } = await req.json();
                const insert = db.prepare("INSERT INTO events (date, title, description, color, importance, image) VALUES ($date, $title, $description, $color, $importance, $image)");
                insert.run({
                    $date: date,
                    $title: title,
                    $description: description,
                    $color: color,
                    $importance: importance,
                    $image: image
                });
                return new Response("Event added successfully", { status: 201 });
            } catch (e) {
                console.error("Error adding event:", e);
                return new Response(`Error adding event: ${e.message}`, { status: 500 });
            }
        }
    },
    "/events/:id": {
        PUT: async req => {
            const id = req.params.id;
            const { date, title, description, color, importance, image } = await req.json();
            const update = db.prepare("UPDATE events SET date = $date, title = $title, description = $description, color = $color, importance = $importance, image = $image WHERE id = $id");
            update.run({
                $id: id,
                $date: date,
                $title: title,
                $description: description,
                $color: color,
                $importance: importance,
                $image: image
            });
            return new Response("Event updated successfully");
        },
        DELETE: req => {
            const id = req.params.id;
            const del = db.prepare("DELETE FROM events WHERE id = $id");
            del.run({ $id: id });
            return new Response("Event deleted successfully");
        }
    },
    "/upload": {
        POST: async req => {
            const formData = await req.formData();
            const file = formData.get("file");
            const filePath = `public/uploads/${file.name}`;
            await Bun.write(filePath, file);
            return new Response(JSON.stringify({ path: `/uploads/${file.name}` }), {
                headers: { "Content-Type": "application/json" },
            });
        }
    },
    "/public/*": (req) => {
        const url = new URL(req.url);
        const filePath = "public" + url.pathname.replace("/public", "");
        const file = Bun.file(filePath);
        return new Response(file);
    },
    "/*": index,
  },
    
  fetch(req) {
    return new Response(null, { status: 404 });
  },
  error() {
    return new Response(null, { status: 404 });
  },
  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`Listening on http://localhost:${server.port}`);