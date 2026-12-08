const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/photos', (req, res) => {
    const dirPath = path.join(__dirname, 'public', 'media', 'photos');
    fs.readdir(dirPath, (err, files) => {
        if (err) return res.json([]);
        const images = files.filter(f => /\.(jpg|jpeg|png|webp|gif)$/i.test(f));
        res.json(images);
    });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
