# La bombilla

Haz clic en la bombilla para encenderla y apagarla. [Haz click para ver una demo de la app](https://omiras.github.io/Lightbulb-Effect-Project/).

## Tu turno

1. Recupera `#bulb` del DOM con `document.querySelector`.
2. Asocia una función al clic con `addEventListener`.
3. En cada clic, cambia la apariencia de la bombilla. En `style.css`, `.bulb-off` muestra `lightoff.png` y `.bulb-on` muestra `lighton.png`.
4. Comprueba que los clics alternan entre encendida y apagada.

Los archivos `index.html`, `style.css`, `app.js` y las dos imágenes están en la raíz. Abre `index.html` en el navegador; no hace falta instalar nada.

## Recordatorio

Para recuperar un elemento y escuchar un clic:

```js
const boton = document.querySelector("#mi-boton");
boton.addEventListener("click", function () {
  console.log("Has hecho clic");
});
```

Para cambiar una clase, puedes usar `elemento.classList.add("activa")`, `elemento.classList.remove("activa")` o `elemento.classList.toggle("activa")`. Por ejemplo, `toggle` añade la clase si falta y la quita si ya existe.

**¿Hace falta una variable de estado?** No es imprescindible: la clase del elemento puede indicar si está encendido. Como práctica adicional, puedes usar `let encendida = false` y una función que aplique la imagen o clase correspondiente. Llama a esa función al iniciar la página y después de cada clic. Así el valor inicial y lo que se ve siempre coinciden.

## Bonus

Prueba otra interacción: enciende la bombilla al entrar el puntero y apágala al salir. Usa `mouseenter` y `mouseleave` en vez de `click`.
