const http = require('http');

const students = [
  { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
  { id: 2, nom: 'Bennani', prenom: 'Youssef', filiere: 'ID' },
  { id: 3, nom: 'Chraibi', prenom: 'Salma', filiere: 'DEV' },
  { id: 4, nom: 'Daoudi', prenom: 'Omar', filiere: 'AI' },
  { id: 5, nom: 'El Idrissi', prenom: 'Lina', filiere: 'DEV' }
];

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.end('Bienvenue sur Student API');
  } else if (req.method === 'GET' && req.url === '/students') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(students));
  } else if (req.method === 'GET' && req.url === '/about') {
    res.end('API de gestion des etudiants - TP01 Node.js');
  } else if (req.method === 'GET' && req.url === '/health') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ status: 'OK', service: 'Student API' }));
  } else {
    res.statusCode = 404;
    res.end('Page introuvable');
  }
});

const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => {
  console.log(`Serveur Student API : ${PORT}`);
});


