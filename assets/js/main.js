// Load hymns and render them
async function loadHymns() {
  const response = await fetch('data/hymns.json');
  const data = await response.json();
  const hymns = data.hymns;

  const hymnList = document.getElementById('hymnList');
  hymnList.innerHTML = '';

  hymns.forEach(hymn => {
    const card = document.createElement('div');
    card.classList.add('hymn-card');
    card.innerHTML = `
      <h2>Hymn ${hymn.number}</h2>
      <p><strong>${hymn.title}</strong></p>
    `;
    card.addEventListener('click', () => {
      localStorage.setItem('selectedHymn', JSON.stringify(hymn));
      window.location.href = 'hymn.html';
    });
    hymnList.appendChild(card);
  });

  // Search functionality
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('.hymn-card').forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
  });
}

loadHymns();
