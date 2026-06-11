import React from 'react';
// Importamos Routes, Route y Link de react-router-dom
import { Routes, Route, Link } from 'react-router-dom';
// Importamos las herramientas de Bootstrap que vamos a usar
import { Container, Navbar, Nav, Row, Col, Carousel, Card, Accordion, Table, Alert, ListGroup, Modal, Button } from 'react-bootstrap';
import { useState } from 'react'; // <--- Asegúrate de tener el useState importado
import './estilo.css'; 

// ==========================================
// 1. COMPONENTE: PAG0 (BIENVENIDA)
// Aquí aplicamos las dos columnas de tu dibujo: Carrusel + Card
// ==========================================
function Pag0(props) {
  return (
    <Row className="g-4 align-items-stretch">
      {/* Columna Izquierda: Carrusel */}
      <Col md={6}>
        <Carousel className="shadow rounded overflow-hidden h-100">
          <Carousel.Item style={{ height: '380px' }}>
            <img
              className="d-block w-100 h-100 object-fit-cover"
              src="/img/imagen1.jfif"
              alt="Día del trabajo"
            />
            <Carousel.Caption className="bg-dark bg-opacity-50 rounded">
              <p>Homenaje a los trabajadores bolivianos.</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item style={{ height: '380px' }}>
            <img
              className="d-block w-100 h-100 object-fit-cover"
              src="/img/imagen2.jfif"
              alt="Esfuerzo"
            />
            <Carousel.Caption className="bg-dark bg-opacity-50 rounded">
              <p>Historia y mucho mas</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </Col>

      {/* Columna Derecha: Card */}
      <Col md={6}>
        <Card className="h-100 shadow border-0">
          <Card.Body className="d-flex flex-column justify-content-center text-center p-4">
            <Card.Title className="fs-2 fw-bold text-dark mb-3">
              ¡Bienvenida!
            </Card.Title>
            <Card.Text className="fs-5 text-muted">
              En esta pagina veremos todo sobre el Día del Trabajo en Bolivia, desde la historia hasta como es el feriado en Bolivia.
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

// ==========================================
// 2. COMPONENTE: PAG1 (HISTORIA)
// ==========================================
function Pag1(props) {
  return (
    <Row>
      {/* Columna Izquierda: Componente 1 - ACORDEÓN */}
      <Col md={6} className="mb-4">
        <h3>Hitos Históricos</h3>
        <Accordion defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <Accordion.Header>1886 - Mártires de Chicago</Accordion.Header>
            <Accordion.Body>
              Trabajadores en EE. UU. iniciaron una huelga exigiendo la jornada laboral de 8 horas, dando origen al primero de mayo.
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="1">
            <Accordion.Header>1906 - Primera Conmemoración en Bolivia</Accordion.Header>
            <Accordion.Body>
              La primera conmemoración del Día del Trabajador (1 de Mayo) en Bolivia se realizó en 1906 en la ciudad de La Paz. Esta primera celebración consistió en una tímida velada artística organizada por un pequeño sindicato de obreros paceños.
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="2">
            <Accordion.Header>1952 - Revolución Nacional</Accordion.Header>
            <Accordion.Body>
              La Revolución Nacional de 1952 en Bolivia, iniciada el 9 de abril, fue un proceso político y social que transformó las estructuras económicas y ciudadanas del país al derrocar al régimen oligárquico de los "barones del estaño" e instaurar un nuevo modelo estatal liderado por el Movimiento Nacionalista Revolucionario (MNR)
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Col>

      {/* Columna Derecha: Componente 2 - TABLA */}
      <Col md={6} className="mb-4">
        <h3>Logros de las grandes marchas</h3>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Logros</th>
              <th>Descripción</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1943</td>
              <td>Promulgación de la Ley General del Trabajo.</td>
            </tr>
            <tr>
              <td>8 Horas</td>
              <td>Jornada laboral máxima permitida por ley.</td>
            </tr>
            <tr>
              <td>Aguinaldo</td>
              <td>Sueldo anual complementario obligatorio.</td>
            </tr>
          </tbody>
        </Table>
      </Col>
    </Row>
  );
}

// ==========================================
// 3. COMPONENTE: PAG2 (PERSONAJES)
// ==========================================
function Pag2(props) {
  return (
    <div>
      
      {/* Componente 1: Tarjetas (Cards) de los Personajes */}
      <h3 className="mb-4 text-dark fw-bold">Personajes historicos</h3>
      <Row xs={1} md={4} className="g-4 mb-5">
        
        <Col>
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="fw-bold">Juan Lechín Oquendo</Card.Title>
              <Card.Text className="text-muted">
                Histórico líder de la COB y del sindicato minero, pieza fundamental en las luchas y conquistas obreras del país.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="fw-bold">Domitila Chungara</Card.Title>
              <Card.Text className="text-muted">
                Líder minera y feminista que encabezó la histórica huelga de hambre que logró debilitar a la dictadura militar.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="fw-bold">Genaro Flores Santos</Card.Title>
              <Card.Text className="text-muted">
                Destacado dirigente sindical campesino y fundador de la CSUTCB, clave en la unificación de las bases rurales.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="h-100">
            <Card.Body>
              <Card.Title className="fw-bold">Simón Iturri Patiño</Card.Title>
              <Card.Text className="text-muted">
                Conocido como el "Barón del Estaño", su imperio minero marcó el contexto económico y las tensiones laborales de la época.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

      </Row>

      {/* Componente 2: Carrusel (Carousel) de Imágenes Locales */}
      <h3 className="mb-4 text-dark fw-bold">Mas imagenes :) </h3>
      <Carousel style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <Carousel.Item style={{ height: '520px' }}>
          <img
            className="d-block w-100 h-100 object-fit-cover rounded"
            src="/img/imagen3.jfif"
            alt="Movimiento obrero"
          />
          
        </Carousel.Item>

        <Carousel.Item style={{ height: '520px' }}>
          <img
            className="d-block w-100 h-100 object-fit-cover rounded"
            src="/img/imagen4.jfif"
            alt="Centros mineros"
          />
        </Carousel.Item>

        <Carousel.Item style={{ height: '520px' }}>
          <img
            className="d-block w-100 h-100 object-fit-cover rounded"
            src="/img/imagen5.jfif"
            alt="Centros mineros"
          />
        </Carousel.Item>

      </Carousel>

    </div>
  );
}

// ==========================================
// 4. COMPONENTE: PAG3 (FERIADO)
// ==========================================
function Pag3(props) {
  // Estados para controlar las dos ventanas modales
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

  return (
    <div>
      <h3 className="mb-4 text-dark fw-bold">Como es el Feriado Nacional</h3>
      
      <Row className="g-4">
        {/* COLUMNA IZQUIERDA: LISTA DE TRADICIONES */}
        <Col md={6}>
          <h5 className="fw-bold mb-3">¿Cómo se vive en las calles?</h5>
          <ListGroup className="shadow-sm">
            <ListGroup.Item className="py-3">
              <strong>Marchas masivas:</strong> Sindicatos y trabajadores recorren los centros históricos.
            </ListGroup.Item>
            <ListGroup.Item className="py-3">
              <strong>Actos Oficiales:</strong> Discursos presidenciales en la Plaza Murillo u otras sedes.
            </ListGroup.Item>
            <ListGroup.Item className="py-3">
              <strong>Descanso Total:</strong> Mercados, bancos y comercios cierran sus puertas.
            </ListGroup.Item>
          </ListGroup>
        </Col>

        {/* COLUMNA DERECHA: LAS 2 CAJAS CON MODALES */}
        <Col md={6}>
          <h5 className="fw-bold mb-3">Información Legal( cosas que quiza no sabias)</h5>
          <Row className="g-3">
            {/* Caja 1 */}
            <Col xs={12}>
              <Card className="text-center shadow-sm">
                <Card.Body>
                  <Card.Title>Pago Extraordinario</Card.Title>
                  <Card.Text className="small text-muted">¿Qué pasa si te toca trabajar este día?</Card.Text>
                  <Button variant="outline-danger" onClick={() => setShow1(true)}>Ver Detalles</Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Caja 2 */}
            <Col xs={12}>
              <Card className="text-center shadow-sm">
                <Card.Body>
                  <Card.Title>Derecho al Descanso</Card.Title>
                  <Card.Text className="small text-muted">Conoce la ley que protege este feriado.</Card.Text>
                  <Button variant="outline-danger" onClick={() => setShow2(true)}>Ver Detalles</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* VENTANA MODAL 1 (PAGO EXTRA) */}
      <Modal show={show1} onHide={() => setShow1(false)} centered>
        <Modal.Header closeButton className="bg-danger text-white">
          <Modal.Title>Remuneración en Feriado</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>De acuerdo a la Ley General del Trabajo, si un empleado trabaja en feriado nacional, tiene derecho a percibir el <strong>triple de su remuneración</strong> diaria normal.</p>
          <p className="text-muted small">*Esto aplica tanto para el sector público como privado.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow1(false)}>Cerrar</Button>
        </Modal.Footer>
      </Modal>

      {/* VENTANA MODAL 2 (DERECHO AL DESCANSO) */}
      <Modal show={show2} onHide={() => setShow2(false)} centered>
        <Modal.Header closeButton className="bg-danger text-white">
          <Modal.Title>Constitución Política</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>El Estado Plurinacional de Bolivia garantiza el descanso obligatorio como un derecho fundamental para la recuperación de las fuerzas del trabajador.</p>
          <p>Ningún empleador puede obligar a trabajar bajo amenaza de despido.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow2(false)}>Cerrar</Button>
        </Modal.Footer>
      </Modal>

    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL (EL ARMADO FINAL)
// ==========================================
function Principal(props) {
  return (
    <div className="d-flex flex-column" style={{ minHeight: '100vh', backgroundColor: '#fff200' }}>
      
      {/* EL MENÚ HECHO CON BOOTSTRAP Y ENLACES DE ROUTER */}
      <Navbar bg="danger" variant="dark" expand="lg" className="shadow mb-4">
        <Container>
          <Navbar.Brand className="fw-bold text-white">Día del Trabajo</Navbar.Brand>
          <Navbar.Toggle aria-controls="menu-laboral" />
          <Navbar.Collapse id="menu-laboral">
            <Nav className="ms-auto gap-2">
              <Nav.Link as={Link} to="/" className="fw-bold text-white">Bienvenida</Nav.Link>
              <Nav.Link as={Link} to="/Pag1" className="fw-bold text-white">Historia</Nav.Link>
              <Nav.Link as={Link} to="/Pag2" className="fw-bold text-white">Personajes</Nav.Link>
              <Nav.Link as={Link} to="/Pag3" className="fw-bold text-white">Feriado</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* EL CUERPO CENTRAL DE LA PÁGINA */}
      <Container className="flex-grow-1 mb-5">
        <Routes>
          <Route path='/' element={<Pag0 />} />
          <Route path='/Pag1' element={<Pag1 />} />
          <Route path='/Pag2' element={<Pag2 />} />
          <Route path='/Pag3' element={<Pag3 />} /> {/* <-- Aquí agregamos la Pag3 que faltaba */}
        </Routes>
      </Container>

      {/* EL FOOTER DE TU DIBUJO */}
      <footer className="bg-success text-white text-center py-3 mt-auto">
        <Container>
            <p className="mb-0 fw-medium">
            Diseñado por: Ailen Abigail Mendoza Flores, 2026
            </p>
        </Container>
        </footer>

    </div>
  );
}

export default Principal;