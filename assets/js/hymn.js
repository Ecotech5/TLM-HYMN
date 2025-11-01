document.addEventListener('DOMContentLoaded', () => {
  const hymn = JSON.parse(localStorage.getItem('selectedHymn'));
  const titleEl = document.getElementById('hymnTitle');
  const contentEl = document.getElementById('hymnContent');

  if (!hymn) {
    contentEl.innerHTML = "<p>Hymn not found. Please return to the homepage.</p>";
    return;
  }

  titleEl.textContent = `Hymn ${hymn.number}: ${hymn.title}`;

  contentEl.innerHTML = hymn.stanzas.map((stanza, i) => `
    <div class="stanza">
      <h3>Stanza ${i + 1}</h3>
      <p>${stanza.replace(/\n/g, "<br>")}</p>
    </div>
  `).join('');

  if (hymn.chorus) {
    contentEl.innerHTML += `
      <div class="chorus">
        <h3>Chorus</h3>
        <p>${hymn.chorus.replace(/\n/g, "<br>")}</p>
      </div>
    `;
  }
});
