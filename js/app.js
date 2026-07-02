const form = document.querySelector('#search-form');
const input = document.querySelector('#search-input');
const results = document.querySelector('#results');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;

    results.innerHTML = `<p>Searching for: <strong>${q}</strong>…</p>`;

    const res = await fetch(`http://localhost:3000/search?q=${encodeURIComponent(q)}`);
    const data = await res.json();

    results.innerHTML = "";

    if (data.length === 0) {
        results.innerHTML = "<p>No results found.</p>";
        return;
    }

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <a href="${item.url}" target="_blank">${item.title}</a>
            <p>${item.desc}</p>
            <small>Category: ${item.category}</small><br>
            <small>Status: ${item.status}</small><br>
            <small>Score: ${item.score}</small>
        `;
        results.appendChild(card);
    });
});
