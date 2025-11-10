document.getElementById('criteriaForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const difficulty = document.getElementById('difficulty').value;
  const multiplayer = document.getElementById('multiplayer').value;
  const saveAbility = document.getElementById('saveAbility').value;
  const resultsDiv = document.getElementById('results');

  resultsDiv.innerHTML = "<em>Loading...</em>";

  Papa.parse('UFO 50 - Sheet1.csv', {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function(results) {
      const filtered = results.data.filter(row =>
        row.Difficulty?.trim() === difficulty &&
        row['Multiplayer?']?.trim() === multiplayer &&
        row['Save Ability']?.trim() === saveAbility
      );

      let criteriaHeader = `<h2>Here are the games that are <em>${difficulty}</em> in difficulty, <em>${multiplayer}</em>, and have a save ability of <em>${saveAbility}</em>:</h2>`;

      if (filtered.length > 0) {
        resultsDiv.innerHTML = criteriaHeader + '<ul>' +
          filtered.map(row => `<li>${row['Game Title']}</li>`).join('') +
          '</ul>';
      } else {
        resultsDiv.innerHTML = criteriaHeader + '<p>No matches found.</p>';
      }
    },
    error: function(err, file, inputElem, reason) {
      resultsDiv.innerHTML = `<p>Error loading or parsing CSV: ${reason}</p>`;
    }
  });
});