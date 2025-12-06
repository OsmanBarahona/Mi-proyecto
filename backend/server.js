const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Datos de ejemplo para la API
const items = [
  { id: 1, title: 'Libro de Angular', category: 'books', author: 'Juan Pérez' },
  { id: 2, title: 'Tutorial de Node.js', category: 'tutorials', author: 'María García' },
  { id: 3, title: 'Curso de TypeScript', category: 'courses', author: 'Carlos López' },
  { id: 4, title: 'Guía de Redux', category: 'guides', author: 'Ana Martínez' },
  { id: 5, title: 'Video de Express.js', category: 'videos', author: 'Pedro Sánchez' },
];

// Ruta GET con filtrado por querystring
app.get('/api/items', (req, res) => {
  const { category, search, author } = req.query;
  let filtered = [...items];

  if (category) {
    filtered = filtered.filter(item => item.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    filtered = filtered.filter(item => 
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (author) {
    filtered = filtered.filter(item => 
      item.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  res.json({
    success: true,
    count: filtered.length,
    data: filtered
  });
});

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API funcionando. Usa /api/items para obtener datos.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor Express en http://localhost:${PORT}`);
  console.log(`📚 API disponible en http://localhost:${PORT}/api/items`);
});