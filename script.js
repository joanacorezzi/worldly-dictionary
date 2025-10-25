//Getting the references to HTML elements
const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const  resultsDiv = document.getElementById('results');
const errorDiv = document.getElementById('error');
//listen for form submission
form.addEventListener('submit', function(event) {
event.preventDefault(); //to stop the page from refreshing
const word = input.value.trim();
if (word !=='') {
    getWordData(word); //calling API function
}
});
 //fetch the date from the dictionary API 
function getWordData(word) {
    resultsDiv.innerHTML = ''; //to clear old results
    errorDiv.textContent = 'loading...';
   
   fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`)
    .then(response => {
    if (!response.ok) {
        throw new Error('word not found'); 
    }
    return response.json(); // convert to JSON
   })
   .then(data => {
   displayWordData(data);
    errorDiv.textContent = ''; 
})
    .catch(error => {
        showError(error.message); //show error message
        resultsDiv.innerHTML = ''; 

    });
}
//display data on the page
function displayWordData(data) {
    if (!Array.isArray(data) || data.length === 0) {
        showError('word not found');
        return;
    }
const entry = data[0]; //result from API
 const word = entry.word; //word searched
 //check is pronunciation exists
  const phonetic = entry.phonetics && entry.phonetics[0] && entry.phonetics[0].text ? entry.phonetics[0].text : "";
  
    const partOfSpeech = entry.meanings[0].partOfSpeech;
  const definition = entry.meanings[0].definitions[0].definition;

  const firstMeaning = entry.meanings[0];
  //to get synonyms
  const synArr = (firstMeaning.synonyms && firstMeaning.synonyms.length) ? firstMeaning.synonyms.slice(0, 8) : [];
//create HTML is synonyms exist
  const synHTML = synArr.length ? `<p><strong>Synonyms: </strong> ${synArr.join(",")}</p>` : "";
  
  //update page results
resultsDiv.innerHTML = `
    <h2>${word}</h2>
    <p>${phonetic}</p>
    <p><strong>${partOfSpeech}</strong></p>
    <p>${definition}</p>
    ${synHTML}
  `;
}
//display error messages
  function showError(message) {
  errorDiv.textContent = message;
}