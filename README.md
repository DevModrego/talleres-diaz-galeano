# Talleres Díaz-Galeano

[Probar la web](https://devmodrego-taller.gauzycliff32.chatgpt.site) · [Vista móvil](390.jpg)

La idea era que alguien con un golpe en el coche pudiera consultar los servicios del taller y preparar un presupuesto desde el móvil. También hay un catálogo de ocasión y un comparador para ver cómo cambia un faro después de pulirlo.

![Portada del taller en escritorio](1280.jpg)

## Cómo probarla

Entra en **Servicios**, elige chapa y pintura y escribe un modelo de coche. Al pulsar **Ver mensaje** aparece la consulta con los datos que has rellenado. La demo termina ahí. No envía mensajes ni reserva citas. Las fotos y las fichas son ilustrativas.

## En local

La web está hecha con HTML, CSS y JavaScript. Puedes abrir [docs/index.html](docs/index.html) en tu equipo o levantar un servidor desde la raíz del proyecto.

```bash
python3 -m http.server 8000 --directory docs
```

Abre [localhost:8000](http://localhost:8000). Los coches se editan en [catalogo.js](docs/catalogo.js) y la lógica del comparador y los formularios está en [app.js](docs/app.js).

[María Modrego](https://github.com/DevModrego)
