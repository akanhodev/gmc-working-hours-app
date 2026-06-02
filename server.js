const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const publicDir = path.join(__dirname, "public");

// ---- Custom middleware: only allow access during working hours ----
// Monday to Friday (1-5), between 9:00 and 17:00.
function workingHours(req, res, next) {
  // Always allow static assets (CSS, images) so even the closed page stays styled.
  if (req.path.startsWith("/css/")) {
    return next();
  }

  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    return next();
  }

  // Outside working hours -> show closed page
  res.status(403).sendFile(path.join(publicDir, "closed.html"));
}

app.use(workingHours);

// Serve the static HTML/CSS (runs only after the middleware allows it)
app.use(express.static(publicDir));

// ---- Routes ----
app.get("/", (req, res) => {
  res.sendFile(path.join(publicDir, "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(publicDir, "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(publicDir, "contact.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
