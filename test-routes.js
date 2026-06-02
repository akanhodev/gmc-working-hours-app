const express = require("express");
const path = require("path");
const app = express();
const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));
app.get("/", (req, res) => res.sendFile(path.join(publicDir, "home.html")));
app.get("/services", (req, res) =>
  res.sendFile(path.join(publicDir, "services.html")),
);
app.get("/contact", (req, res) =>
  res.sendFile(path.join(publicDir, "contact.html")),
);
const s = app.listen(3002, async () => {
  for (const r of ["/", "/services", "/contact", "/css/style.css"]) {
    const res = await fetch("http://localhost:3002" + r);
    const body = await res.text();
    const title = (body.match(/<title>([^<]*)<\/title>/) || [, "(css)"])[1];
    console.log(
      r.padEnd(16),
      "->",
      res.status,
      "|",
      body.length,
      "bytes |",
      title,
    );
  }
  s.close();
});
