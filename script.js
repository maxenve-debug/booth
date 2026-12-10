// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("now-showing");

  // Clear any static example tickets
  container.innerHTML = "";

  // Loop through the movies array from movie.js
  movies.forEach(movie => {
    const ticket = document.createElement("article");
    ticket.classList.add("ticket-card");

    ticket.innerHTML = `
      <div class="ticket-poster">
        <img src="${movie.poster}" alt="${movie.title} poster" loading="lazy">
      </div>
      <div class="ticket-info">
        <h3>${movie.title}</h3>
        <p class="meta">${movie.year} · ${movie.runtime} · ${movie.genre}</p>
        <div class="ticket-footer">
          <span class="admit">ADMIT ONE</span>
          <button class="collect-btn">Collect Stub</button>
        </div>
      </div>
    `;

    container.appendChild(ticket);
  });
});
