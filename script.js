const form = document.querySelector('form');
const resultDiv = document.querySelector('.result');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const word = document.getElementById("word-input").value.trim();
    if (word === "") {
        resultDiv.innerHTML = "<p>Please enter a word.</p>";
        return;
    }
    getWordInfo(word);
});

async function getWordInfo(word) {
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

        
        if (response.status === 404) {
            resultDiv.innerHTML = "<p>Word not found!</p>";
            return;
        }

        const data = await response.json();

        if (!data[0] || !data[0].meanings) {
            resultDiv.innerHTML = "<p> Word not found!</p>";
            return;
        }

        const actualWord = data[0].word;
        const partOfSpeech = data[0].meanings[0].partOfSpeech;
        const meaning = data[0].meanings[0].definitions[0].definition;
        const example = data[0].meanings[0].definitions[0].example || "No example available";

        resultDiv.innerHTML = `
            <h2>${actualWord}</h2>
            <p><strong>Part of Speech:</strong> ${partOfSpeech}</p>
            <p><strong>Meaning:</strong> ${meaning}</p>
            <p><strong>Example:</strong> ${example}</p>
        `;
    } catch (error) {
        resultDiv.innerHTML = "<p> Something went wrong. Please try again.</p>";
        console.error(error);
    }

    
}
