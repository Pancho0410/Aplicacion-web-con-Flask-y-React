
import { Container, Button, Form } from 'react-bootstrap'

import { Fragment, useState, useEffect } from 'react'
import { Nota } from './components/Nota.jsx'
import './styles/general.css'

export const App = () => {

  const [titulo, setTitulo] = useState("")
  const [contenido, setContenido] = useState("")
  const [mensaje, setMensaje] = useState("")
  const [notas, setNotas] = useState([])
  // const [notas, setNotas] = useState([
  //   {
  //     id: 1,
  //     titulo: "Nota de prueba",
  //     contenido: "Contenido de la nota de prueba"
  //   },
  //   {
  //     id: 2,
  //     titulo: "Nota de prueba 2",
  //     contenido: "Contenido de la nota de prueba"
  //   }
  // ])


  const agregarNota = async (e) => {
    try {
      const res = await fetch("http://localhost:5000/agregarNota", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo, contenido })
      })

      const data = await res.json()

      if (!res.ok) {
        setMensaje(data.error || "Error al crear la nota")
      } else {
        setMensaje(data.message)
        // limpiar inputs
        setTitulo("")
        setContenido("")

        console.log("Nota creada:", data.nota)
      }
    } catch (err) {
      setMensaje("Error de conexión con el servidor")
    }
  }

  const listarNotas = async () => {
    try {
      const res = await fetch("http://localhost:5000/listarNotas")
      const data = await res.json()

      if (!res.ok) {
        setMensaje(data.error || "Error al listar las notas")
      } else {
        setNotas(data.notas)
      }
    } catch (err) {
      setMensaje("Error de conexión con el servidor")
    }
  }

  const eliminarNota = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/eliminarNota/${id}`, {
        method: "DELETE"
      })

      const data = await res.json()

      if (!res.ok) {
        setMensaje(data.error || "Error al eliminar la nota")
      } else {
        setMensaje(data.message)
        listarNotas()
      }
    } catch (err) {
      setMensaje("Error de conexión con el servidor")
    }
  }

  useEffect(() => {
    listarNotas()
  }, [notas])

  return (
    <Fragment>

      <Container className='container-space'>
        <h1 className='text-bg-primary p-3'> Mis Notas - USAC</h1>


        <div className='mt-3'>
          <h2>Agregar una nueva nota</h2>
          <Form>
            <Form.Group className="mb-3" controlId="titulo">
              <Form.Label>Titulo</Form.Label>
              <Form.Control type="text" placeholder="nueva nota" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="contenido">
              <Form.Label>Contenido</Form.Label>
              <Form.Control as="textarea" rows={3} value={contenido} onChange={(e) => setContenido(e.target.value)} />
            </Form.Group>
          </Form>

          <div className='d-flex justify-content-end '>
            <Button className='mb-3 d-flex justify-content-end' variant="success" onClick={agregarNota}>Agregar Nota</Button>
          </div>
        </div>
        <h2>Todas mis notas</h2>

        <div className='d-flex gap-3'>

          {
            notas.map(nota => (
              <Nota key={nota.id} nota={nota} Eliminar={eliminarNota} />
            ))
          }
        </div>

      </Container>

    </Fragment>


  )
}
