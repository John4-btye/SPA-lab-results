document.addEventListener("DOMContentLoaded", () => {
  console.log("Wordly SPA loaded");

  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  const results = document.getElementById("results");

  form.addEventListener("submit", handleSearch);

  function handleSearch(event) {
    event.preventDefault();

    const word = input.value.trim();
    console.log("Search submitted:", word);

    if (!word) {
      displayError("Please enter a word.");
      return;
    }

    fetchWordData(word);
  }

  function fetchWordData(word) {
    console.log("Fetching data for:", word);

    results.innerHTML = "<p>Loading...</p>";

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
      .then(response => {
        if (!response.ok) throw new Error("Word not found");
        return response.json();
      })
      .then(data => displayResults(data[0]))
      .catch(() => displayError("Word not found. Please try another."));
  }

  function displayResults(wordData) {
    results.classList.add("highlight");

    let html = `<h2 class="word-title">${wordData.word}</h2>`;

    if (wordData.phonetics?.length) {
      const phonetic = wordData.phonetics[0].text || "";
      const audio = wordData.phonetics[0].audio || "";

      html += `<p class="phonetic">${phonetic}</p>`;

      if (audio) {
        html += `
          <audio controls>
            <source src="${audio}" type="audio/mpeg">
          </audio>
        `;
      }
    }

    wordData.meanings.forEach(meaning => {
      html += `<p class="part-of-speech">${meaning.partOfSpeech}</p>`;
      meaning.definitions.forEach(def => {
        html += `<p class="definition">• ${def.definition}</p>`;
        if (def.example) {
          html += `<p class="example">${def.example}</p>`;
        }
        if (def.synonyms?.length) {
          html += `<p class="synonyms">Synonyms: ${def.synonyms.join(", ")}</p>`;
        }
      });
    });

    results.innerHTML = html;
  }

  function displayError(message) {
    results.classList.remove("highlight");
    results.innerHTML = `<p class="error">${message}</p>`;
  }
});
