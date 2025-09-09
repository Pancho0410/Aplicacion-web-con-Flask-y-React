from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

CORS(app)

# Arreglo para almacenar datos en memoria
notas = []  # arreglo de diccionarios -> conjunto de llaves y valores | objeto mutable
next_id = 1

# nota = {
#     "id": 1,
#     "titulo": "Mi primera nota",
#     "contenido": "Contenido de mi primera nota"
# }



@app.route('/', methods=['GET'])
def welcome():
    return jsonify({"message":"Bienvenido a mi API en Flask!"} ), 200


@app.route('/agregarNota', methods=['POST'])
def agregar_nota():
    global next_id  # Si dentro de una función quieres leer esa variable, no pasa nada. Pero si dentro de la función quieres modificarla (asignarle un nuevo valor), Python por defecto crea una nueva variable local, en lugar de usar la global.
    data = request.get_json()

    titulo = data.get('titulo')
    contenido = data.get('contenido')

    if not titulo or not contenido:
        return jsonify({"error": "Faltan datos obligatorios"}), 400
    
    nueva_nota = {
        "id": next_id,
        "titulo": titulo,
        "contenido": contenido
    }

    notas.append(nueva_nota)
    next_id += 1

    return jsonify({"message":"Nota creada correctamente","nota":nueva_nota}), 200

@app.route('/listarNotas', methods=['GET'])
def listar_notas():
    # print(notas)
    return jsonify({"notas": notas}), 200


# ----- Funcion para encontrar la nota -------------
def find_note(note_id: int):                                        # n for n in notas -> list comprehension
    return next((n for n in notas if n["id"] == note_id), None)  # | GENERAOR - por cada nota en mis notas voy a buscar el id, next devuelve la prime coincidencia si no encuentra nada manda None

# -------------------------------------------------

@app.route("/modificarNota/<int:note_id>", methods=["PUT"])
def actualizar_nota(note_id: int):
    nota = find_note(note_id)
    if not nota:
        return jsonify({"message": "Nota no encontrada"}), 404

    data = request.get_json()
    titulo = data.get('titulo')
    contenido = data.get('contenido')

    if not titulo or not contenido:
        return jsonify({"error": "Faltan datos obligatorios"}), 400
    
    nota["titulo"] = titulo
    nota["contenido"] = contenido

    return jsonify({"message": "Nota modificada correctamente","nota":nota}), 200


@app.route("/eliminarNota/<int:note_id>", methods=["DELETE"])
def eliminar_nota(note_id: int):
    global notas
    nota = find_note(note_id)
    if not nota:
        return jsonify({"error": "Nota no encontrada"}), 404

    notas = [n for n in notas if n["id"] != note_id]  # no estamos modificando la lista existente, sino que estás creando una nueva lista con todos los elementos menos el que tiene ese id
    return jsonify({"mensaje": "Nota eliminada"}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)