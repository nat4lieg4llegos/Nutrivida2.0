import { useState } from 'react'
import { Link } from 'react-router-dom'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import MensajeFormulario from '../atoms/MensajeFormulario'
import AuthService from '../../services/AuthService'

function FormularioLogin({ onIniciarSesion }) {
  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mensaje, setMensaje] = useState('')

  const ingresar = (e) => {
    e.preventDefault()

    // Campos vacíos
    if (usuario.trim() === '') {
      setMensaje('Debes ingresar tu usuario o correo electrónico.')
      return
    }

    if (contrasena.trim() === '') {
      setMensaje('Debes ingresar tu contraseña.')
      return
    }

    // El backend valida el usuario en la tabla usuarios y responde con el token JWT y el rol
    AuthService.login(usuario.trim(), contrasena)
      .then((response) => {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('emailUsuario', response.data.usuario)

        // ADMIN entra al Panel de Control; USER entra como paciente
        if (response.data.rol === 'ADMIN') {
          onIniciarSesion('admin')
        } else {
          onIniciarSesion('usuario')
        }
      })
      .catch((error) => {
        if (error.response && error.response.status === 401) {
          setMensaje('Usuario o contraseña incorrectos.')
        } else {
          setMensaje('No se pudo conectar con el servidor. Revisa que el backend esté encendido.')
        }
      })
  }

  return (
    <Form className="login-formulario" onSubmit={ingresar} noValidate>
      <h1>Iniciar sesión</h1>
      <p className="login-descripcion">Ingresa tus datos para acceder a tu cuenta NutriVida.</p>

      <Form.Group className="campo-login" controlId="emailSes">
        <Form.Label>Usuario o correo electrónico</Form.Label>
        <Form.Control
          type="text"
          autoComplete="username"
          placeholder="ejemplo@gmail.com"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />
      </Form.Group>

      <Form.Group className="campo-login" controlId="contraSes">
        <Form.Label>Contraseña</Form.Label>
        <Form.Control
          type="password"
          autoComplete="current-password"
          placeholder="Ingresa tu contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
        />
      </Form.Group>

      <Button type="submit" className="boton-login">
        Iniciar sesión
      </Button>

      <MensajeFormulario texto={mensaje} tipo="error" />

      <div className="login-enlaces">
        <p>
          ¿No tienes una cuenta? <Link to="/registro">Regístrate aquí</Link>
        </p>
        <Link to="/">← Volver al inicio</Link>
      </div>
    </Form>
  )
}

export default FormularioLogin