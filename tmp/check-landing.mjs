import { writeFileSync, readFileSync } from "node:fs";

async function grab(url, file) {
  const res = await fetch(url);
  const text = await res.text();
  writeFileSync(file, text);
  return { status: res.status, text };
}

const home = await grab("http://localhost:3000/", "tmp/landing-home.html");
const pos = await grab("http://localhost:3000/pos", "tmp/landing-pos.html");
const h = home.text;
console.log(
  JSON.stringify(
    {
      home: home.status,
      pos: pos.status,
      hero: h.includes("Find your next"),
      cats: h.includes("What brings you here?"),
      explore: h.includes("Explore what's out there"),
      cards: (h.match(/hh-card-price/g) || []).length,
      showing: (h.match(/Showing \d+ of \d+ listings/) || [])[0] ?? null,
      posOld: pos.text.includes("Your shop is on NakuruHub"),
    },
    null,
    2,
  ),
);
