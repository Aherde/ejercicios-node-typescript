# Ejercicios Node.js y TypeScript

## Estudiante

Alejandra Herde  
C.I: 23.711.974  

## Asignatura

Programación III - Módulo 1

## Profesor

Carlos Márquez

## Descripción del proyecto

Este repositorio contiene la resolución de dos ejercicios prácticos desarrollados con Node.js y TypeScript.

En el primer ejercicio se implementó una aplicación con Node.js que solicita el nombre de un animal favorito mediante un formulario HTML. Al enviar el formulario, el servidor intercepta la solicitud y redirige a una segunda vista donde se muestra el animal ingresado.

En el segundo ejercicio se utilizó TypeScript para crear enumeraciones de géneros de películas y países. Luego, se creó una lista de películas y se mostró la información en consola.

## Ejercicios desarrollados

### Ejercicio 1: Node.js y dos vistas HTML

El ejercicio consiste en solicitar al usuario el nombre de su animal favorito. Para ello, se creó una primera vista llamada `index.html`, donde se encuentra el formulario, y una segunda vista llamada `resultado.html`, donde se muestra el animal ingresado.

El servidor se ejecuta con Node.js en `localhost:3000`.

### Ejercicio 2: TypeScript y enumeraciones

El ejercicio consiste en utilizar TypeScript para definir enumeraciones relacionadas con géneros de películas y países. Luego, se organizó una lista de películas con nombre, género y país, mostrando los resultados en consola.

## Tecnologías utilizadas

- Node.js
- TypeScript
- HTML
- ts-node
- Visual Studio Code

## Estructura del proyecto

```txt
EJERCICIOS-NODE-TYPESCRIPT/
│
├── ejercicio1-animal/
│   ├── views/
│   │   ├── index.html
│   │   └── resultado.html
│   ├── server.ts
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── ejercicio2-typescript/
│   ├── ejercicio2.ts
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

## Instalación general

Para descargar el proyecto desde GitHub, se puede clonar el repositorio con el siguiente comando:

```bash
git clone https://github.com/TU-USUARIO/ejercicios-node-typescript.git
```

Luego ingresar a la carpeta principal:

```bash
cd ejercicios-node-typescript
```

## Ejecución del Ejercicio 1

Ingresar a la carpeta del primer ejercicio:

```bash
cd ejercicio1-animal
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el servidor:

```bash
npm run dev
```

Abrir en el navegador:

```txt
http://localhost:3000
```

Una vez abierta la página, se debe escribir el nombre de un animal favorito en el formulario y presionar el botón de envío. La aplicación redirigirá a una segunda vista donde se mostrará el animal ingresado.

## Ejecución del Ejercicio 2

Desde la carpeta principal, ingresar a la carpeta del segundo ejercicio:

```bash
cd ejercicio2-typescript
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el archivo TypeScript:

```bash
npm run dev
```

También puede ejecutarse directamente con:

```bash
npx ts-node ejercicio2.ts
```

El resultado se mostrará en la consola, listando las películas con su respectivo género y país.

## Compilación con TypeScript

Para compilar cualquiera de los ejercicios, ejecutar dentro de la carpeta correspondiente:

```bash
npx tsc
```

## Nota importante

La carpeta `node_modules` no se incluye en el repositorio porque se genera automáticamente al ejecutar:

```bash
npm install
```

También se ignora la carpeta `dist`, ya que corresponde a archivos generados durante la compilación.

## Conclusión

El proyecto cumple con los dos ejercicios solicitados en la evaluación práctica. En el primer ejercicio se utilizó Node.js para interceptar un formulario y mostrar el valor enviado en una segunda vista HTML. En el segundo ejercicio se utilizó TypeScript para crear enumeraciones de género y país, organizar una lista de películas y mostrar la información en consola.