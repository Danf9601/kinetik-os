const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
app.use(express.json());

app.post('/save-component', (req, res) => {
  const { filename, componentCode, storyCode } = req.body;
  fs.writeFileSync(path.join(__dirname, 'src', `${filename}.jsx`), componentCode);
  fs.writeFileSync(path.join(__dirname, 'src', `${filename}.stories.jsx`), storyCode);
  res.send('Archivos guardados');
});

app.listen(3001, () => console.log('Servidor de inyección activo en puerto 3001'));