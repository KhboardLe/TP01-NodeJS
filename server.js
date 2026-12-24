require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const app = require('./app');

const PORT = Number(process.env.PORT || 3000);
app.set('port', PORT);

async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connexion MongoDB reussie !');
    const server = http.createServer(app);
    server.listen(PORT, () => {
      console.log('Serveur sur le port ' + PORT);
    });
  } catch (error) {
    console.error('Connexion MongoDB impossible :', error.message);
    process.exit(1);
  }
}

start();
