

async function saveEvents() {
  const url = "https://serpapi.com/search.json?engine=google_events&q=Events+in+Cameroon&hl=en&gl=us&api_key=e884f5a0aad78d463ff29085e51d56467df80bf99cb67de4b343ee1308d26ae4";

  try {
    const res = await fetch(url);
    const data = await res.json();

    fs.writeFileSync("events.json", JSON.stringify(data, null, 2));
    console.log("✅ events.json mis à jour");
  } catch (err) {
    console.error("❌ Erreur lors de la récupération :", err);
  }
}

saveEvents();
