// En este ejercicio uso TypeScript para enumerar géneros de películas
// y países de películas. Utilizo enum porque me permite crear listas
// fijas de opciones para trabajar de forma más ordenada.

// Esta enumeración contiene diferentes géneros de películas.

enum GeneroPelicula {
  Accion = "Acción",
  Comedia = "Comedia",
  Terror = "Terror",
  Romance = "Romance",
  Animacion = "Animación",
  Drama = "Drama"
}

// Esta enumeración contiene países relacionados con las películas.

enum PaisPelicula {
  Venezuela = "Venezuela",
  EstadosUnidos = "Estados Unidos",
  Mexico = "México",
  Colombia = "Colombia",
  CoreaDelSur = "Corea del Sur",
  Espana = "España"
}

// Creo una interfaz para definir cómo debe estar formada cada película.
// Cada película tendrá nombre, género y país.

interface Pelicula {
  nombre: string;
  genero: GeneroPelicula;
  pais: PaisPelicula;
}

// Aquí creo una lista de películas.
// Cada una usa un género y un país de las enumeraciones anteriores.

const peliculas: Pelicula[] = [
  {
    nombre: "La aventura final",
    genero: GeneroPelicula.Accion,
    pais: PaisPelicula.EstadosUnidos
  },
  {
    nombre: "Risas de verano",
    genero: GeneroPelicula.Comedia,
    pais: PaisPelicula.Mexico
  },
  {
    nombre: "Sombras en la noche",
    genero: GeneroPelicula.Terror,
    pais: PaisPelicula.Espana
  },
  {
    nombre: "Amor en primavera",
    genero: GeneroPelicula.Romance,
    pais: PaisPelicula.Colombia
  },
  {
    nombre: "Un mundo animado",
    genero: GeneroPelicula.Animacion,
    pais: PaisPelicula.CoreaDelSur
  },
  {
    nombre: "Historia venezolana",
    genero: GeneroPelicula.Drama,
    pais: PaisPelicula.Venezuela
  }
];

// Esta función recorre la lista de películas y muestra en consola
// el nombre de la película, su género y el país.

function mostrarPeliculas(): void {
  console.log("Listado de películas");
  console.log("--------------------");

  peliculas.forEach((pelicula, indice) => {
    console.log(`${indice + 1}. Película: ${pelicula.nombre}`);
    console.log(`   Género: ${pelicula.genero}`);
    console.log(`   País: ${pelicula.pais}`);
    console.log("--------------------");
  });
}

// Llamo la función para mostrar la información.

mostrarPeliculas();