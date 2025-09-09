# USO DE FLASK

## Instalacion de librerias

- **Flask**

servidor para crear nuestros endpoints `(Rutas o puntos de acceso de nuestra api)`

- **CORS**

Cross-Origin Resource Sharing (Compartición de Recursos de Origen Cruzado).
Es un mecanismo de seguridad de los navegadores que controla cómo un frontend puedecomunicarse con un backend cuando no están en el mismo dominio.

Supongamos que nuestra aplicacion React esta corriendo en:

```bash
http://localhost:3000
```
y nuestra API de Flask en:

```bash
http://localhost:5000
```
Aunque tengamos ambas en nuestra computadora, los navegadores las considerandiferentes orígenes (porque el puerto cambia: 3000 ≠ 5000).

Si React intenta pedirle datos a Flask, el navegador lo bloquea por seguridad paraevitar ataques de tipo Cross-Site Request Forgery (CSRF) o accesos no autorizados.

CORS permite que el servidor (Flask en este caso) le diga al navegador: 
***Está bien, yo autorizo que este frontend específico pueda pedirme información***

Esto se hace agregando cabeceras HTTP especiales en las respuestas del backend, como:

```bash
Access-Control-Allow-Origin: http://localhost:3000
```

Con esto, el navegador entiende que React (en el puerto 3000) tiene permiso para consumir la API de Flask (en el puerto 5000).

**Comando para la instalacion:**

```bash
pip install flask flask-cors
```

## Estructura basica de Api en Flask

```python
# ---------- Importaciones ----------
from flask import Flask, request, jsonify  
from flask_cors import CORS                 

# ---------- Crear la app ----------
app = Flask(__name__)

# ---------- CORS (elige una de las dos opciones) ----------
# Opción A: CORS para toda la app (permite cualquier origen)
CORS(app)

# Opción B: CORS limitado a orígenes específicos
CORS(app, origins=["http://localhost:3000", "http://localhost:5173"])

# ---------- Rutas (endpoints) ----------
@app.route("/datos", methods=["GET"])
def obtener_datos():
    respuesta = {"mensaje": "Hola desde Flask", "items": [1, 2, 3]}
    return jsonify(respuesta), 200  


# ---------- Arranque local ----------
if __name__ == "__main__":
    app.run(debug=True, port=5000)

```

### Uso de las importaciones importaciones en Flask

- **Flask**: Crea la aplicación web y permite definir rutas (endpoints).
- **request**: Accede a la información enviada en la solicitud HTTP (body, headers, params).
- **jsonify**: Convierte diccionarios de Python en respuestas JSON válidas.
- **CORS**: Habilita el acceso desde otros orígenes.

### Intancia del servidor Flask

`app = Flask(__name__)`

- **`app`**: es la instancia principal donde se registran rutas y configuraciones.  
- **`Flask(...)`**: crea la aplicación web (el servidor), se puede ver como un tipo de constructor.  
- **`__name__`**: es una variable especial de Python que indica el nombre del módulo actual.  
  - Si el archivo se ejecuta directamente, `__name__ == "__main__"`.  
  - Flask lo usa para ubicar recursos (plantillas, archivos estáticos) y saber dónde iniciar la app.

app es el objeto principal que representa nuestra aplicación.

### Descomposicion de endpoint

```python
@app.route("/datos", methods=["GET"])
def obtener_datos():
    respuesta = {"mensaje": "Hola desde Flask", "items": [1, 2, 3]}
    return jsonify(respuesta), 200  
```

`@app.route("/datos", methods=["GET"])`

- `@`: indica un decorador en Python, es una función especial que modifica el comportamiento de otra función sin cambiar su código.
- `app.route`: en Flask, conecta una URL con una función.
- "`/datos"`: es el endpoint (la ruta de acceso en la URL).
- `"methods=["GET"]`: define que este endpoint solo acepta el método ***HTTP GET***.

`@app.route(...)` le dice a la aplicación, ***Cuando alguien visite esta URL (/datos) con este método HTTP (GET), ejecuta la función que está debajo.***

`def obtener_datos():`

- Define la función de Python que se ejecutará cuando alguien haga la petición al endpoint.
- El nombre puede ser cualquiera, pero se recomienda que sea descriptivo.

`respuesta = {"mensaje": "Hola desde Flask", "items": [1, 2, 3]}`
- Se crea un diccionario de Python con los datos que se enviarán al cliente.
- Este diccionario luego se convierte a formato JSON.

`return jsonify(respuesta), 200`

- `jsonify(respuesta)`: convierte el diccionario de Python en una respuesta JSON válida.

```JSON
{
  "mensaje": "Hola desde Flask",
  "items": [1, 2, 3]
}

```
- `200` es el código de estado HTTP que indica que la petición fue exitosa.

Ejemplos comunes:

- 200: OK
- 201: Creado
- 404: No encontrado
- 500: Error interno del servidor


### Levantar el servidor

`if __name__ == '__main__'`

- En Python, cada archivo tiene una variable especial llamada `__name__`.
- Si ejecutas el archivo directamente entonces __name__ == "__main__".

Si en lugar de eso se importa ese archivo en otro, __name__ no será "__main__", sino el nombre del módulo.

En resumen:

- Si el archivo se ejecuta directamente → `__name__ == "__main__"`.
- Si el archivo se importa en otro → `__name__` será el nombre del módulo (ej. "app").
- En Flask, esto se usa para que el servidor (`app.run`) solo arranque si corres el archivo directamente, y no cuando se importas desde otro script.

`app.run(debug=True, port=5000)`

Es el comando que levanta el servidor web de Flask.

Parámetros importantes:

`debug=True`: activa el modo depuración

- Recarga automática cuando cambiamos el código.
- Muestra mensajes de error detallados en el navegador.

`port=5000`: indica en qué puerto escuchará el servidor (por defecto ya es 5000, pero se puede cambiarlo, ej. port=8000).