# Experiment 6 – Express Server Serving Separate HTML Pages

**Aim:** Build an Express server that serves individual HTML files for `/`, `/about` and `/contact` using the Node.js FS module.

## Install and run

```bash
cd Experiment-06-Express-HTML-Pages
npm install
npm start
```

Open these routes in a browser:

- `http://localhost:3000/` – Home page
- `http://localhost:3000/about` – About page
- `http://localhost:3000/contact` – Contact page
- `http://localhost:3000/services` – Unknown route; returns `Page not found` with status 404

The helper reads files asynchronously with `fs.readFile()`. A read error returns status 500. Successful pages return status 200 with HTML content type.

Capture the three page routes and the 404 test as `output/Experiment-06.png` (or separate clearly named files).
