import { useState, useContext } from "react"
import Contexto from './Contexto'

function Formulario({crearColor}){

    let [textoInput,setTextoInput] = useState("")
    let [error,setError] = useState(false)
    let { token } = useContext(Contexto)


    return <form onSubmit={ evento => {
                    evento.preventDefault()

                    setError(false)

                    if(/^([0-9]{1,3},){2}[0-9]{1,3}$/.test(textoInput)){
        
                        let rgb = textoInput.split(",").map(n => Number(n));

                        let valido = true;

                        let i = 0;

                        while(valido && i < rgb.length){
                            valido = rgb[i] <= 255;
                            i++;
                        }

                        if(valido){
                            let [r,g,b] = rgb;

                            return fetch("https://sistema-colores-czha.onrender.com/nuevo",{
                                method : "POST",
                                headers : {
                                    "Content-Type" : "application/json",
                                    "Authorization": "Bearer " + token
                                },
                                body : JSON.stringify({r,g,b})
                            })
                            .then(res => res.json())
                            .then( ({id, error}) => {
                                if(!error){
                                    crearColor({
                                        _id : id,
                                        r,g,b
                                    })
                                    return setTextoInput("")
                                }
                                console.log("error al crear el color")})

                        }
                    }

                    setError(true)
                } }>
                <input type="text" placeholder="rrr,ggg,bbb" value={textoInput} onChange={ evento => setTextoInput(evento.target.value) } />
                <p className={ `error ${ error ? "visible" : "" }` }>debe escribir tres valores entre 0 y 255 separados por comas</p>
                <input type="submit" value="crear color" />
            </form>
}

export default Formulario 