

const express = require('express');
const hbs = require('hbs');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;
const productosPath = './productos.json';


// Configuración del motor de plantillas hbs
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Registrar partials (para simular un layout)
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Ruta principal
app.get('/', (req, res) => {
  res.render('home', { title: 'Inicio - Tienda Online' });
});

// Mostrar productos
app.get('/productos', (req, res) => {
  fs.readFile(productosPath, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error al leer los productos');
    const productos = JSON.parse(data || '[]');
    res.render('productos', { productos, title: 'Productos - Tienda Online' });
  });
});

// Agregar productos
app.post('/productos', (req, res) => {
  const nuevoProducto = req.body;

  fs.readFile(productosPath, 'utf8', (err, data) => {
    let productos = [];
    if (!err && data) productos = JSON.parse(data);

    productos.push(nuevoProducto);

    fs.writeFile(productosPath, JSON.stringify(productos, null, 2), (err) => {
      if (err) return res.status(500).send('Error al guardar el producto');
      res.redirect('/productos');
    });
  });
});

// Manejo de error 404
app.use((req, res) => {
  res.status(404).send('<h1>404 - Página no encontrada</h1>');
});

// Manejo de errores generales
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('¡Algo salió mal en el servidor!');
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor ejecutándose en http://localhost:${port}`);
});
