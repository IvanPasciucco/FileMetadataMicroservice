var express = require('express');
var cors = require('cors');
// 1. Requerir Multer para manejar subida de archivos
var multer = require('multer');
require('dotenv').config()

var app = express();

app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', function (req, res) {
    res.sendFile(process.cwd() + '/views/index.html');
});

// -----------------------------------------------------------------
// SOLUCIÓN FILE METADATA MICROSERVICE
// -----------------------------------------------------------------

// 2. Configuración de Multer
// 'dest' indica dónde guardar el archivo temporalmente.
// Si no pones 'dest', el archivo se guarda en memoria (buffer), que también sirve.
const upload = multer({ dest: 'uploads/' });

// 3. Endpoint POST /api/fileanalyse
// 'upload.single('upfile')' es el middleware mágico.
// 'upfile' es el name="" del input en el HTML de FreeCodeCamp.
app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
  
  // Si no se subió ningún archivo, manejar el error
  if (!req.file) {
    return res.json({ error: "No file uploaded" });
  }

  // 4. Devolver los metadatos requeridos
  // req.file contiene toda la info gracias a Multer
  res.json({
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size
  });
});

// -----------------------------------------------------------------

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port)
});