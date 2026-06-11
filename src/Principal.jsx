import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
function Principal() {
  const [pagina, setPagina] = useState('bienvenida');
  return (
    <div className="container-fluid d-flex flex-column vh-100 p-0 border border-dark border-2">
      
      <nav className="navbar bg-light border-bottom border-dark border-2 py-3">
        <div className="container-fluid d-flex justify-content-center">
          <span className="navbar-brand mb-0 h1 fw-bold">DE Ailen Abigail Mendoza Flores</span>
        </div>
      </nav>
      <div className="row g-0 flex-grow-1">
        
        <div className="col-md-2 border-end border-dark border-2 p-3 bg-light text-center">
          <h6 className="fw-bold text-decoration-underline mb-3">MENU</h6>
          <div className="d-grid gap-2">
            <button onClick={() => setPagina('bienvenida')} className="btn btn-outline-dark fw-bold">
              BIENVENIDA
            </button>
            <button onClick={() => setPagina('perfil')} className="btn btn-outline-dark fw-bold">
              PERFIL
            </button>
          </div>
        </div>

        <div className="col-md-7 p-4 d-flex flex-column justify-content-center align-items-center">
          
          
          {pagina === 'bienvenida' && (
            <div className="w-100 text-center">
              <h4 className="fw-bold mb-3 text-danger">Inauguración Mundial 2026</h4>
              
              <div id="carruselMundial" className="carousel slide shadow rounded" data-bs-ride="carousel">
                <div className="carousel-inner rounded">
                  <div className="carousel-item active"><img src="/img/imag.jfif" className="d-block w-100 img-carrusel" alt="1" /></div>
                  <div className="carousel-item"><img src="/img/imag2.jfif" className="d-block w-100 img-carrusel" alt="2" /></div>
                  <div className="carousel-item"><img src="/img/imag.jfif" className="d-block w-100 img-carrusel" alt="3" /></div>
                  <div className="carousel-item"><img src="/img/imag4.jfif" className="d-block w-100 img-carrusel" alt="4" /></div>
                  <div className="carousel-item"><img src="/img/imag5.jfif" className="d-block w-100 img-carrusel" alt="5" /></div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carruselMundial" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carruselMundial" data-bs-slide="next">
                  <span className="carousel-control-next-icon"></span>
                </button>
              </div>
            </div>
          )}

          {/* SI LA PÁGINA ES PERFIL, MUESTRA TU ESPACIO VACÍO */}
          {pagina === 'perfil' && (
            <div className="w-100 text-center">
              <p className="fw-semibold text-start mb-4">• Detalle: Grilla con la letra A de Abigail.</p>
              
              {/* Aquí adentro puedes armar tu letra con HTML y CSS como tú sabes hacerlo */}
              <div className="mi-grilla-personalizada">
                {/* Pon tus divs aquí */}
              </div>
            </div>
          )}

        </div>

        {/* COLUMNA DERECHA: PUBLICIDAD */}
        <div className="col-md-3 border-start border-dark border-2 p-3 bg-light d-flex flex-column justify-content-center align-items-center">
          <h6 className="fw-bold text-decoration-underline mb-3">PUBLICIDAD</h6>
          <div className="border border-secondary border-dashed p-3 bg-white text-center rounded">
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Abigail" alt="Avatar" className="img-fluid rounded-circle mb-2" style={{ maxWidth: '80px' }} />
            <p className="small text-muted m-0">Foto animada de la diseñadora</p>
          </div>
        </div>

      </div>

      {/* 3. PIE DE PÁGINA */}
      <div className="border-top border-dark border-2 py-2 text-center bg-light fw-bold">
        DISEÑADO POR: ABIGAIL, 2026
      </div>

    </div>
  );
}

export default Principal;