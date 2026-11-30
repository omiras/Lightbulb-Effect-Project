const bulb = document.querySelector("#bulb");
let encendida = false;

function mostrarBombilla() {
  bulb.className = encendida ? "bulb-on" : "bulb-off";
  bulb.setAttribute("aria-pressed", String(encendida));
  bulb.setAttribute("aria-label", encendida ? "Apagar bombilla" : "Encender bombilla");
}

bulb.addEventListener("click", function () {
  encendida = !encendida;
  mostrarBombilla();
});

mostrarBombilla();
