import React, { useState } from "react"; 

import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import Habitaciones from './components/Habitaciones';
import TiposHabitacion from './components/TiposHabitacion';
import Servicios from './components/Servicios';
import Reservas from './components/Reservas';

// Importación de los nuevos componentes independientes
import ReservaServicios from './components/ReservaServicios';
import Facturacion from './components/Facturacion';

import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('usuarios');
  const [selectedUser, setSelectedUser] = useState(null);
  const [refreshListToggle, setRefreshListToggle] = useState(false);

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setCurrentView('usuarios');
  };

  const handleSaveComplete = () => {
    setSelectedUser(null);
    setRefreshListToggle(prev => !prev); 
  };

  const changeView = (view) => {
    setSelectedUser(null);
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case 'usuarios':
        return (
          <div className="content-wrapper">
            <h2 className="main-title">GESTIÓN DE USUARIOS HOTEL EL SOL</h2>
            <UserForm
              userToEdit={selectedUser}
              onSaveComplete={handleSaveComplete}
            />
            <UserList
              onUserEdit={handleEditUser}
              refreshListToggle={refreshListToggle}
            />
          </div>
        );

      case 'tiposHabitacion':
        return <TiposHabitacion />;

      case 'habitaciones':
        return <Habitaciones />;

      case 'servicios':
        return <Servicios />;

      // CORRECCIÓN: Se eliminó el espacio extra para que la vista cargue correctamente
      case 'reservas': 
        return <Reservas />;

      // NUEVOS CASOS SEPARADOS
      case 'reservaServicios':
        return <ReservaServicios />;

      case 'facturacion':
        return <Facturacion />;

      default:
        return <div className="vista-no-reconocida">Vista no reconocida</div>;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Hotel El Sol - Administración</h1>

        <nav className="navbar-horizontal">
          <ul>
            <li>
              <button
                onClick={() => changeView('usuarios')}
                className={currentView === 'usuarios' ? 'active' : ''}
              >
                Usuarios
              </button>
            </li>

            <li>
              <button
                onClick={() => changeView('tiposHabitacion')}
                className={currentView === 'tiposHabitacion' ? 'active' : ''}
              >
                Tipos Habitación
              </button>
            </li>

            <li>
              <button
                onClick={() => changeView('habitaciones')}
                className={currentView === 'habitaciones' ? 'active' : ''}
              >
                Habitaciones
              </button>
            </li>

            <li>
              <button
                onClick={() => changeView('servicios')}
                className={currentView === 'servicios' ? 'active' : ''}
              >
                Servicios
              </button>
            </li>

            <li>
              <button
                onClick={() => changeView('reservas')}
                className={currentView === 'reservas' ? 'active' : ''}
              >
                Reservas
              </button>
            </li>

            {/* BOTONES NUEVOS AGREGADOS SIN ALTERAR EL ESTILO */}
            <li>
              <button
                onClick={() => changeView('reservaServicios')}
                className={currentView === 'reservaServicios' ? 'active' : ''}
              >
                Reserva Servicios
              </button>
            </li>

            <li>
              <button
                onClick={() => changeView('facturacion')}
                className={currentView === 'facturacion' ? 'active' : ''}
              >
                Facturación
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        {renderView()}
      </main>
    </div>
  );
}

export default App;