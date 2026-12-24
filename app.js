// const express = require('express');
// const Thing = require('./models/thing');
// const app = express();

// // Middleware CORS
// app.use((req, res, next) => {
//   res.setHeader('Access-Control-Allow-Origin', '*');
//   res.setHeader('Access-Control-Allow-Headers',
//     'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
//   res.setHeader('Access-Control-Allow-Methods',
//     'GET, POST, PUT, DELETE, PATCH, OPTIONS');
//   if (req.method === 'OPTIONS') {
//     return res.sendStatus(204);
//   }
//   next();
// });

// // Middleware JSON
// app.use(express.json());

// // Route principale
// app.get('/', (req, res) => {
//   res.send('API de gestion des articles');
// });

// function getFields(body) {
//   const { title, description, imageUrl, userId, price } = body || {};
//   return { title, description, imageUrl, userId, price };
// }

// // CREATE - POST
// app.post('/api/stuff', async (req, res, next) => {
//   try {
//     const thing = new Thing(getFields(req.body));
//     await thing.save();
//     res.status(201).json(thing);
//   } catch (error) {
//     next(error);
//   }
// });

// // READ ALL - GET
// app.get('/api/stuff', async (req, res, next) => {
//   try {
//     const things = await Thing.find();
//     res.status(200).json(things);
//   } catch (error) {
//     next(error);
//   }
// });

// // READ ONE - GET :id
// app.get('/api/stuff/:id', async (req, res, next) => {
//   try {
//     const thing = await Thing.findOne({ _id: req.params.id });
//     if (!thing) {
//       return res.status(404).json({ message: 'Article introuvable' });
//     }
//     res.status(200).json(thing);
//   } catch (error) {
//     next(error);
//   }
// });

// // UPDATE - PUT :id
// app.put('/api/stuff/:id', async (req, res, next) => {
//   try {
//     const data = getFields(req.body);
//     await new Thing(data).validate();
//     const result = await Thing.updateOne(
//       { _id: req.params.id },
//       { $set: data },
//       { runValidators: true }
//     );
//     if (result.matchedCount === 0) {
//       return res.status(404).json({ message: 'Article introuvable' });
//     }
//     res.status(200).json({ message: 'Objet modifie !' });
//   } catch (error) {
//     next(error);
//   }
// });

// // DELETE - DELETE :id
// app.delete('/api/stuff/:id', async (req, res, next) => {
//   try {
//     const result = await Thing.deleteOne({ _id: req.params.id });
//     if (result.deletedCount === 0) {
//       return res.status(404).json({ message: 'Article introuvable' });
//     }
//     res.status(200).json({ message: 'Objet supprime !' });
//   } catch (error) {
//     next(error);
//   }
// });

// // Gestion des erreurs (Étape 36)
// app.use((req, res) => {
//   res.status(404).json({ message: 'Route introuvable' });
// });

// app.use((err, req, res, next) => {
//   if (err.name === 'ValidationError' || err.name === 'CastError' || err.status === 400) {
//     return res.status(400).json({ message: 'Donnees invalides ou ID incorrect' });
//   }
//   console.error(err.message);
//   res.status(500).json({ message: 'Erreur serveur' });
// });

// module.exports = app;



const express = require('express');
const Thing = require('./models/thing');
const Student = require('./models/student');
const app = express();

// Middleware CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// Middleware JSON
app.use(express.json());

// Route principale
app.get('/', (req, res) => {
  res.send('API de gestion des articles et etudiants');
});

// ==================== STUFF ROUTES ====================
function getFields(body) {
  const { title, description, imageUrl, userId, price } = body || {};
  return { title, description, imageUrl, userId, price };
}

app.post('/api/stuff', async (req, res, next) => {
  try {
    const thing = new Thing(getFields(req.body));
    await thing.save();
    res.status(201).json(thing);
  } catch (error) {
    next(error);
  }
});

app.get('/api/stuff', async (req, res, next) => {
  try {
    const things = await Thing.find();
    res.status(200).json(things);
  } catch (error) {
    next(error);
  }
});

app.get('/api/stuff/:id', async (req, res, next) => {
  try {
    const thing = await Thing.findOne({ _id: req.params.id });
    if (!thing) {
      return res.status(404).json({ message: 'Article introuvable' });
    }
    res.status(200).json(thing);
  } catch (error) {
    next(error);
  }
});

app.put('/api/stuff/:id', async (req, res, next) => {
  try {
    const data = getFields(req.body);
    await new Thing(data).validate();
    const result = await Thing.updateOne(
      { _id: req.params.id },
      { $set: data },
      { runValidators: true }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Article introuvable' });
    }
    res.status(200).json({ message: 'Objet modifie !' });
  } catch (error) {
    next(error);
  }
});

app.delete('/api/stuff/:id', async (req, res, next) => {
  try {
    const result = await Thing.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Article introuvable' });
    }
    res.status(200).json({ message: 'Objet supprime !' });
  } catch (error) {
    next(error);
  }
});

// ==================== STUDENT ROUTES (Étape 38) ====================
function getStudentFields(body) {
  const { nom, prenom, filiere, note } = body || {};
  return { nom, prenom, filiere, note };
}

app.post('/api/students', async (req, res, next) => {
  try {
    const student = new Student(getStudentFields(req.body));
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
});

app.get('/api/students', async (req, res, next) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    next(error);
  }
});

app.get('/api/students/:id', async (req, res, next) => {
  try {
    const student = await Student.findOne({ _id: req.params.id });
    if (!student) {
      return res.status(404).json({ message: 'Etudiant introuvable' });
    }
    res.status(200).json(student);
  } catch (error) {
    next(error);
  }
});

app.put('/api/students/:id', async (req, res, next) => {
  try {
    const data = getStudentFields(req.body);
    await new Student(data).validate();
    const result = await Student.updateOne(
      { _id: req.params.id },
      { $set: data },
      { runValidators: true }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Etudiant introuvable' });
    }
    res.status(200).json({ message: 'Etudiant modifie !' });
  } catch (error) {
    next(error);
  }
});

app.delete('/api/students/:id', async (req, res, next) => {
  try {
    const result = await Student.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Etudiant introuvable' });
    }
    res.status(200).json({ message: 'Etudiant supprime !' });
  } catch (error) {
    next(error);
  }
});

// ==================== GESTION DES ERREURS ====================
app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
});

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError' || err.status === 400) {
    return res.status(400).json({ message: 'Donnees invalides ou ID incorrect' });
  }
  console.error(err.message);
  res.status(500).json({ message: 'Erreur serveur' });
});

module.exports = app;
