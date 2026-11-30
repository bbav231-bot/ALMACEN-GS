// CONFIGURACIÓN DE LA NUBE de este negocio (llénala una vez; ver PASO_A_PASO.txt, paso 3).
// Si dejas "PEGA_AQUI", la app funciona normal pero cada equipo trabaja solo (sin nube).
window.NUBE_CFG = {
  cliente: "SOLAVE",
  equipos: 3, // máximo de equipos conectados a la vez
  firebase: {
    apiKey: "PEGA_AQUI",
    authDomain: "PEGA_AQUI",
    projectId: "PEGA_AQUI",
    storageBucket: "PEGA_AQUI",
    messagingSenderId: "PEGA_AQUI",
    appId: "PEGA_AQUI"
  }
};
