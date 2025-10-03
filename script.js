const form = document.getElementById('entry-form');
const entriesList = document.getElementById('entries-list');


// Carregar entradas do localStorage
let entries = JSON.parse(localStorage.getItem('entries')) || [];


function renderEntries() {
entriesList.innerHTML = '';
entries.forEach((entry, index) => {
const li = document.createElement('li');
li.innerHTML = `<div><strong>${entry.title}</strong><br>${entry.description}<br><small>${entry.date}</small></div>`;


const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Excluir';
deleteBtn.addEventListener('click', () => {
entries.splice(index, 1);
localStorage.setItem('entries', JSON.stringify(entries));
renderEntries();
});


li.appendChild(deleteBtn);
entriesList.appendChild(li);
});
}


form.addEventListener('submit', (e) => {
e.preventDefault();
const title = document.getElementById('title').value;
const description = document.getElementById('description').value;
const date = document.getElementById('date').value;


entries.push({ title, description, date });
localStorage.setItem('entries', JSON.stringify(entries));
renderEntries();
form.reset();
});


renderEntries();


// Registrar o Service Worker
if ('serviceWorker' in navigator) {
navigator.serviceWorker.register('service-worker.js')
.then(() => console.log('Service Worker registrado'))
.catch((err) => console.log('Erro ao registrar Service Worker', err));
}