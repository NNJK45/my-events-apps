const eventsContainer = document.getElementById("events-container");
const loadingText = document.getElementById("loading");

async function fetchEvents() {
  try {
    const res = await fetch("events.json");
    //const res = await fetch("https://serpapi.com/search.json?engine=google_events&q=Events+in+Cameroon&hl=en&gl=us&api_key=e884f5a0aad78d463ff29085e51d56467df80bf99cb67de4b343ee1308d26ae4");
    const data = await res.json();
    const events = data.events_results || [];
    console.log(data);

    if (events.length === 0) {
      eventsContainer.innerHTML = "<p>Aucun événement trouvé.</p>";
      return;
    }

    eventsContainer.innerHTML = events.map(event => `
      <div class="card">
        <img src="${event.thumbnail}" alt="${event.title}">
        <div class="content">
          <h2>${event.title}</h2>
          <p>${event.date?.when}</p>
          <p>${event.description}</p>
          <p>📍 ${event.address.join(", ")}</p>
          <a href="${event.link}" target="_blank">Voir plus</a>
        </div>
      </div>
    `).join("");

  } catch (err) {
    console.error("Erreur API :", err);
    eventsContainer.innerHTML = "<p>Erreur lors du chargement des événements.</p>";
  } finally {
    loadingText.style.display = "none";
  }
}

fetchEvents();
