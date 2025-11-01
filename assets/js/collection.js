fetch("data/hymns.json")
  .then(res => res.json())
  .then(data => {
    const hymns = data.hymns;
    const list = document.getElementById("hymn-list");
    const searchInput = document.getElementById("search");

    function displayHymns(filtered = hymns) {
      list.innerHTML = "";
      filtered.forEach(hymn => {
        const card = document.createElement("div");
        card.className = "hymn-card";
        card.innerHTML = `<h3>${hymn.number}. ${hymn.title}</h3>`;
        card.addEventListener("click", () => {
          window.location.href = `hymn.html?num=${hymn.number}`;
        });
        list.appendChild(card);
      });
    }

    searchInput.addEventListener("input", e => {
      const term = e.target.value.toLowerCase();
      const filtered = hymns.filter(h =>
        h.title.toLowerCase().includes(term) ||
        h.number.toString().includes(term)
      );
      displayHymns(filtered);
    });

    displayHymns();
  });
