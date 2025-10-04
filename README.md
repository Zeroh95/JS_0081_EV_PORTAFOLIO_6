# 🛍️ Tienda Online con Node.js, Express y Handlebars (hbs)

Este proyecto implementa una **pequeña tienda en línea** utilizando **Node.js** y **Express**, con el motor de plantillas **hbs (Handlebars)** para renderizar vistas dinámicas. Permite **visualizar productos**, **agregar nuevos** mediante un formulario y **guardar los datos en un archivo local** (`productos.json`) usando el módulo `fs`.

## 📦 Requisitos del entorno

- Node.js (v16 o superior)
- npm (incluido con Node.js)

Verifica que estén instalados:
```bash
node -v
npm -v
```

## 🚀 Instalación y configuración

1. Crear la carpeta del proyecto y entrar en ella:
```bash
mkdir EV_PORTAFOLIO_6
cd EV_PORTAFOLIO_6
```

2. Inicializar proyecto Node.js:
```bash
npm init -y
```

3. Instalar dependencias:
```bash
npm install express hbs
npm install --save-dev nodemon
```

4. Configurar scripts en `package.json`:
```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

- `npm run start` → Inicia el servidor en modo normal.
- `npm run dev` → Inicia el servidor en modo desarrollo (reinicio automático).

## 🧰 Dependencias utilizadas

| Paquete   | Uso                                               |
|----------|--------------------------------------------------|
| express  | Framework para crear el servidor y manejar rutas |
| hbs      | Motor de plantillas Handlebars para renderizar vistas |
| nodemon  | Reinicia automáticamente el servidor en desarrollo |

## 📂 Estructura de carpetas

```
tienda-online/
├── index.js
├── package.json
├── productos.json
├── views/
│   ├── home.hbs
│   ├── productos.hbs
│   └── partials/
└──       └── header.hbs
```

## ⚙️ Configuración del servidor (`index.js`)

```js
const express = require('express');
const hbs = require('hbs');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;
const productosPath = './productos.json';

// Configuración de hbs y partials
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Ruta raíz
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

// Manejo de errores 404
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
```

## 🖼️ Vistas (hbs)

### Partial de navegación (`views/partials/header.hbs`)
```hbs
<header>
  <nav>
    <a href="/">Inicio</a> |
    <a href="/productos">Productos</a>
  </nav>
  <hr>
</header>
```

### Página principal (`views/home.hbs`)
```hbs
{{> header }}

<h1>¡Bienvenido a la tienda en línea!</h1>
<p>Explora nuestra lista de productos disponibles:</p>
<a href="/productos">Ver productos</a>
```

### Página de productos (`views/productos.hbs`)
```hbs
{{> header }}

<h1>Lista de Productos</h1>
<ul>
  {{#each productos}}
    <li>{{this.nombre}} - ${{this.precio}}</li>
  {{/each}}
</ul>

<h2>Agregar un nuevo producto</h2>
<form method="POST" action="/productos">
  <input type="text" name="nombre" placeholder="Nombre del producto" required>
  <input type="number" name="precio" placeholder="Precio" required>
  <button type="submit">Agregar</button>
</form>
```

## 💾 Persistencia de datos

- Archivo: `productos.json`
```json
[]
```
- Los productos agregados se escriben en este archivo.
- Al visitar `/productos`, se leen y muestran.
- La lectura/escritura es **asíncrona** para no bloquear el servidor.

## 🚀 Cómo ejecutar la aplicación

1. Instalar dependencias:
```bash
npm install
```
2. Ejecutar servidor en desarrollo:
```bash
npm run dev
```
3. Abrir en navegador:
```
http://localhost:3000
```

## 🧪 Pruebas realizadas

1. Ruta `/` muestra página de bienvenida con enlace a productos.
2. Ruta `/productos` muestra la lista de productos guardados.
3. Formulario agrega productos correctamente al archivo JSON (PC con un valor de 500000).
4. Los productos persisten tras reiniciar el servidor.
5. Rutas inexistentes muestran un error 404 personalizado.
6. El servidor maneja errores generales sin caerse.

## 👤 Autor

**Héctor Ureta** – Proyecto educativo de desarrollo Backend con Node.js y Express.



