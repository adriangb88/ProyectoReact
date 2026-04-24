import React from 'react';

function Form({ agregarincidencia }) {
    const manejarEnvio = (e) => {
        e.preventDefault();
        const formulario = e.target;

        const titulo = formulario.titulo.value;
        const descripcion = formulario.descripcion.value;
        const categoria = formulario.categoria.value;
        const urgencia = formulario.urgencia.value;
        const ubicacion = formulario.ubicacion.value;

        agregarincidencia(titulo, {}, descripcion, categoria, urgencia, ubicacion);
        
        formulario.reset();
    };

    return (
        <form onSubmit={manejarEnvio} className="p-4 bg-light rounded shadow-sm">
            <h3 className="mb-3 text-dark">Nueva Incidencia</h3>
            <div className="mb-2">
                <label className="form-label text-dark">Título</label>
                <input name="titulo" className="form-control" required />
            </div>
            <div className="mb-2">
                <label className="form-label text-dark">Descripción</label>
                <textarea name="descripcion" className="form-control" required />
            </div>
            <div className="mb-2">
                <label className="form-label text-dark">Categoría</label>
                <select name="categoria" className="form-select">
                    <option value="Hardware">Hardware</option>
                    <option value="Software">Software</option>
                    <option value="Infraestructura">Infraestructura</option>
                </select>
            </div>
            <div className="mb-2">
                <label className="form-label text-dark">Urgencia</label>
                <select name="urgencia" className="form-select">
                    <option value="Baja">Baja</option>
                    <option value="Media">Media</option>
                    <option value="Alta">Alta</option>
                </select>
            </div>
            <div className="mb-2">
                <label className="form-label text-dark">Ubicación</label>
                <input name="ubicacion" className="form-control" required />
            </div>
            <button type="submit" className="btn btn-primary w-100 mt-3">Registrar</button>
        </form>
    );
}

export default Form;