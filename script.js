const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const results = document.getElementById('results');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const word = input.value.trim().toLowerCase();
  if (!word) {
    results.textContent = 'Please enter a word!';
    return;
  }

  results.textContent = 'Searching...';

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const data = await response.json();

    console.log(data)

    if (data.title) {
      results.textContent = data.title;
      return;
    }

    results.innerHTML = `
      <h2>${data[0].word}</h2>
      <p><strong>Definition:</strong> ${data[0].meanings[0].definitions[0].definition}</p>
      <p><strong>Part of Speech:</strong> ${data[0].meanings[0].partOfSpeech}</p>
      ${data[0].phonetics[0]?.audio ? `<audio controls src="${data[0].phonetics[0].audio}"></audio>` : ''}
    `;
  } catch (err) {
    results.textContent = 'Error fetching data. Try again later.';
  }
});