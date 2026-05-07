// Importo los módulos necesarios de Node.
// http me permite crear el servidor.
// fs me permite leer los archivos HTML.
// path me ayuda a ubicar correctamente los archivos.
// querystring me permite leer los datos enviados desde el formulario.

import * as http from "http";
import * as fs from "fs";
import * as path from "path";
import * as querystring from "querystring";

// Defino el puerto donde se va a ejecutar mi servidor.

const PUERTO = 3000;

// Guardo la ubicación de la carpeta views.
// En esa carpeta estarán las dos vistas HTML del ejercicio.

const rutaVistas = path.join(process.cwd(), "views");

// Esta función carga una vista HTML desde la carpeta views.
// La uso para no repetir el código cada vez que necesite mostrar una página.

function cargarVista(nombreArchivo: string): string {
  return fs.readFileSync(path.join(rutaVistas, nombreArchivo), "utf8");
}

// Esta función limpia el texto que escribe el usuario.
// La uso para mostrar el animal de forma segura en la segunda página.

function limpiarTexto(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Aquí creo el servidor usando Node.
// Según la ruta que visite el usuario, se mostrará una página diferente.

const servidor = http.createServer((req, res) => {
  // TypeScript me indica que req.url podría venir vacío.
  // Por eso creo esta variable para asegurar que siempre tenga un valor.

  const rutaActual = req.url ?? "/";

  // También aseguro el host para poder construir correctamente la URL.

  const hostActual = req.headers.host ?? "localhost:3000";

  // Primera vista: formulario para escribir el animal favorito.

  if (req.method === "GET" && rutaActual === "/") {
    const html = cargarVista("index.html");

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  }

  // En esta parte Node intercepta el formulario.
  // Recibe el animal favorito que escribió el usuario.

  else if (req.method === "POST" && rutaActual === "/animal") {
    let cuerpoFormulario = "";

    req.on("data", (fragmento: Buffer) => {
      cuerpoFormulario += fragmento.toString();
    });

    req.on("end", () => {
      const datos = querystring.parse(cuerpoFormulario);

      const animalFavorito =
        typeof datos.animalFavorito === "string" && datos.animalFavorito.trim() !== ""
          ? datos.animalFavorito
          : "No escribiste ningún animal";

      // Después de recibir el dato, recargo otra página HTML.
      // Envío el nombre del animal por la URL hacia la vista resultado.

      res.writeHead(302, {
        Location: `/resultado?animal=${encodeURIComponent(animalFavorito)}`
      });

      res.end();
    });
  }

  // Segunda vista: muestra el animal favorito que escribió el usuario.

  else if (req.method === "GET" && rutaActual.startsWith("/resultado")) {
    const urlActual = new URL(rutaActual, `http://${hostActual}`);
    const animal = urlActual.searchParams.get("animal") || "No se recibió ningún animal";

    let html = cargarVista("resultado.html");

    // Reemplazo la palabra {{ANIMAL}} por el animal recibido desde el formulario.

    html = html.replace("{{ANIMAL}}", limpiarTexto(animal));

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  }

  // Si el usuario entra a una ruta que no existe, se muestra este mensaje.

  else {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Página no encontrada</h1>");
  }
});

// Inicio el servidor y muestro en consola la dirección para abrirlo.

servidor.listen(PUERTO, () => {
  console.log(`Servidor funcionando en http://localhost:${PUERTO}`);
});