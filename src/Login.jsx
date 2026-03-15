import {useState, useContext} from "react"  
import { Navigate, useNavigate } from "react-router-dom"
import Contexto from "./Contexto"

function Login() {

    let { token, setToken} = useContext(Contexto)

    let [ usuario, setUsuario ] = useState("")
    let [ password, setPassword ] = useState("")


    return token ? <Navigate to="/" /> : <form onSubmit={ evento => {
        evento.preventDefault()
        
        fetch("https://sistema-colores-czha.onrender.com/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ usuario, password })
        })
        .then(res => {
            if(res.status == 200){
                return res.json()
            }   
            throw res.status
        })
        .then( ({token}) => {
            setToken(token)
        })
        .catch( e => {
            console.log("informas al usu" + e)
        })
    }}>
        <input type="text" value={usuario} onChange={(e) => setUsuario(e.target.value)}   placeholder="Usuario" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" />
        <input type="submit" value="Iniciar sesión" /> 
    </form>
}

export default Login;