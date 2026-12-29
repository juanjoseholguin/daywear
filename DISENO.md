# Daywear: diseño

App de una foto o video al día. El tema sale de un día temático real y **el número del almanaque se disfraza** de ese tema. Decidido el 29 de diciembre de 2026.

## Nombre
**Daywear**: lo que se pone el día. Revisado el 29 dic 2026 en App Store (us, co, es, gb) y en búsqueda web: no salió una app con ese nombre. No es una búsqueda de marca registrada.
Descartados: Toma y Fechoría (no le gustaron), Hojita (existe hojita.app), Comparsa (hay varias), Antifaz (existe antifaz.app).

## Rutas comparadas
1. **El número se disfraza (elegida).** Cambia por completo cada día y sigue siendo la misma app: siempre es un almanaque.
2. La palabra es el reloj: letra propia que se estira con la hora. Muy gráfica, pero cansa leerla a diario.
3. El álbum de sobres metálicos en 3D. Vistosa, pero pesa y la foto queda en segundo plano.

## Logo
Una hoja de almanaque arrancada, colgada de un gancho de ropa. Turquesa y ciruela. Va con el nombre en Truculenta 900.

## Color
Marca: turquesa `#19B5A5`, ciruela `#3A1040`, blanco. Cada día trae su traje de cinco colores planos:
| Día | Fondo | Protagonista | Acento | Tinta | Mañana |
|---|---|---|---|---|---|
| Café | `#0B6B45` | `#F3AECA` | `#E3263A` | `#3A160B` | `#F2A33A` |
| Pulpo | `#FF8FA3` | `#4B2FC9` | `#FFD166` | `#1D1147` | `#19B5A5` |
| Star Wars | `#FF6A33` | `#FFFFFF` | `#17A694` | `#14195E` | `#FFC44D` |
| Luna | `#1C2E8C` | `#FFE3A3` | `#FF7D5C` | `#0C1444` | `#8FD3FF` |
De noche el fondo baja a un tono oscuro del mismo color. Nunca negro ni gris.

## Tipografía
**Truculenta** variable (OFL, Omnibus-Type), una sola familia: estrecha y 900 en títulos, 500 en textos, desde 16 px.

## Forma
Papel cortado: colores planos, borde perforado y esquina doblada. Sin sombras suaves, sin píldoras, sin degradados, sin emojis. Las fotos van completas en 3:4, sin filtros.

## Movimiento
Una idea: arrancar la hoja. Se jala de la esquina y cae. Lo demás, de 150 a 300 ms con `transform` y `opacity`. Con `prefers-reduced-motion` la hoja cambia sin caer.

## Iconos
Bloques macizos dibujados para la app, como recortados de la misma cartulina.

## Funciones y la necesidad que atienden
- **Hora de aviso propia y cambio de reto:** a la gente se le olvida subir la foto y publicar se siente como tarea.
- **Empujón:** los grupos se apagan cuando los amigos dejan de publicar.
- **Dos comodines por semana:** faltar un día no borra la racha.
- **Almanaque del mes en imagen:** lo que más valoraban de BeReal era la conexión con amigos y el archivo de recuerdos (encuesta de 333 personas, eprints.bournemouth.ac.uk/41574).

## Fechas comprobadas
Café 1 oct (ico.org). No Violencia 2 oct, Docentes 5 oct, Algodón 7 oct, Lengua Portuguesa 5 may y Luna 20 jul (un.org/en/observances). Animales 4 oct. Pulpo 8 oct (tonmo.com). Correo 9 oct (upu.int). Star Wars 4 may (starwars.com): se nombra el día, sin logos, personajes, letra ni música de la marca. El 21 de julio es «Día libre».

## Fotos de muestra
56 imágenes 3D propias en `public/muestra`, hechas con `herramientas/fotos.html` (three.js, tomado de la carpeta superior). Ninguna es descargada.

## Límites de esta versión
Sin servidor: el parche, los votos ajenos y el muro son de muestra. Los avisos no llegan. Fotos y videos se guardan solo en el dispositivo.

## Idiomas (29 dic 2026)
Inglés por defecto, español si el navegador está en español, y botón ES/EN que se recuerda. Textos en `src/textos/en.js` y `es.js`; `herramientas/tr.mjs` falla si las claves no coinciden. En inglés «parche» es «crew».
