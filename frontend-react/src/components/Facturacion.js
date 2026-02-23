/**
 * SUSTENTACIÓN ACADÉMICA: MÓDULO DE FACTURACIÓN (FRONTEND)
 * Este componente representa la salida del sistema (output).
 * - Independencia: Es un módulo de solo lectura que consolida datos de Reservas y Consumos Extras.
 */
import React, { useState } from 'react';

const Facturacion = () => {
    // Estado para buscar una reserva específica
    const [idReserva, setIdReserva] = useState('');

    return (
        <div className="content-wrapper">
            <h2 className="main-title">MÓDULO DE FACTURACIÓN - HOTEL EL SOL</h2>
            
            <div className="card shadow-sm p-4">
                <div className="row">
                    <div className="col-md-6">
                        <h4>Generar Cuenta Final</h4>
                        <div className="mb-3">
                            <label className="form-label">Ingrese ID de Reserva:</label>
                            <input 
                                type="number" 
                                className="form-control" 
                                value={idReserva}
                                onChange={(e) => setIdReserva(e.target.value)}
                                placeholder="Ej: 101"
                            />
                        </div>
                        <button className="btn btn-success w-100">
                            Consultar Total a Pagar
                        </button>
                    </div>
                    
                    <div className="col-md-6 border-start">
                        <h5>Resumen de Cargos</h5>
                        <p className="text-muted">Ingrese una reserva para ver el detalle...</p>
                        {/* Aquí se mostrarán los datos traídos de la base de datos */}
                    </div>
                </div>

                <hr />
                <div className="text-end">
                    <button className="btn btn-warning" onClick={() => window.print()}>
                        🖨️ Imprimir Factura
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Facturacion;