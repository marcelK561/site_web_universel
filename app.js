const express = require('express');
//const { status } = require('express/lib/reponse')
const path = require('path');
const app = express();
const port = 3001;
//dossier public contenant uniquement les images / css / js
app.use(express.static(path.join(__dirname, 'public')));

//definition du moteur de recherche
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'vue')));

app.get('/', (req, res) => {
    const titre = 'Accueil';
    
res.status(200).render('index', { titre });
});
app.get('/admission', (req, res) => {
    const titre = 'Admission';
    
    
res.status(200).render('admission', { titre });
});
app.get('/apropos', (req, res) => {
    const titre = 'À propos';
    
res.status(200).render('apropos', { titre });
});
app.get('/transport', (req, res) => {
    const titre = 'Transport';
    
res.status(200).render('transport', { titre });
});
app.get('/contact', (req, res) => {
    const titre = 'Contact';
    
res.status(200).render('contact', { titre });
});
app.use((req, res) => {
    const titre = ' 404 not found';
res.status(404).render('erreur', { titre });
});
app.listen(port, () => {
console.log(`serveur actif port ${port}`);
});
app.listen(port, () => {
console.log(`votre application écoute sur le port ${port}`);
});