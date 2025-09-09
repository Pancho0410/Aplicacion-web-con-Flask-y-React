import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import '../styles/nota.css'

export const Nota = ({ nota, Eliminar }) => {
    return (
        <Card className='nota'>
            <Card.Body>
                <Card.Title>{nota.titulo}</Card.Title>
                <Card.Text>
                    {nota.contenido}
                </Card.Text>
                <Button variant="primary">Editar</Button>
                <Button className='ms-3' variant="danger" onClick={() => Eliminar(nota.id)}>Eliminar</Button>


            </Card.Body>
        </Card>
    )
}
