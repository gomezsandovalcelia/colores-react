import { useState, useEffect, useContext } from 'react'
import { Navigate } from 'react-router-dom'
import Formulario from './Formulario'
import Contexto from './Contexto'
import Color from './Color'
import ModalEditar from './ModalEditar'

function App() {

  let { token, setToken } = useContext(Contexto)


  let [colores,setColores] = useState([])

  useEffect(() => { 
    fetch("https://sistema-colores-czha.onrender.com/colores", {
      headers: {
        "Authorization": "Bearer " + token
      }
    })
    .then(res => res.json())
    .then(colores => setColores(colores)
    )
  }, [] )

  function crearColor(color){
    setColores([...colores,color])
  }
  function borrarColor(id){
    setColores(colores.filter( color => color._id != id ))
  }
  function actualizarColor(id,objColor){
    setColores(colores.map( c => {
      if(c._id == id){
        objColor._id = id;
        return objColor
      }
      return c;   
    }))
  }

  return !token ? <Navigate to="/login" /> : <>
        <Formulario crearColor={crearColor} />
        <ul>
          {
            colores.map(({_id,r,g,b}) => <Color key={_id} id={_id} r={r} g={g} b={b} borrarColor={borrarColor} actualizarColor={actualizarColor} />)
          }
        </ul>
        <button className="logout" onClick={ () => {
          setColores([])
          setToken(null )
        }}>log out</button>
        </>
}

export default App
