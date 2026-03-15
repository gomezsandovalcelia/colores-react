import { useState, useContext } from "react"
import Contexto from "./Contexto"
function ModalEditar({setEditando, actualizarColor,r,g,b,id}){
    
    let { token } = useContext(Contexto)
    let [inputR, setInputR] = useState(r)
    let [inputG, setInputG] = useState(g)
    let [inputB, setInputB] = useState(b)

    return <div className="modal-editar modal-visible">
                <div className="modal">
                    <div className="color" style={ { backgroundColor : `rgb(${inputR},${inputG},${inputB})` } }></div>
                    <input type="range" min="0" max="255" value={inputR} onChange={ (e) => setInputR(e.target.value) } />
                    <input type="range" min="0" max="255" value={inputG} onChange={ (e) => setInputG(e.target.value) } />
                    <input type="range" min="0" max="255" value={inputB} onChange={ (e) => setInputB(e.target.value) } />
                    <button onClick={ () => {
                        if( inputR != r || inputG !== g || inputB !== b ){
                            [r,g,b] = [inputR, inputG, inputB]  
                            return fetch ("https://sistema-colores-czha.onrender.com/actualizar/" + id, {
                                method : "PATCH",
                                headers : {
                                    "Authorization": `Bearer ${token}`,
                                    "Content-Type" : "application/json"
                                },
                                body : JSON.stringify({r,g,b})
                            }   )
                            .then( ({status}) => {
                                if(status == 204){
                                    actualizarColor(id,{r,g,b})
                                    return setEditando(false)
                                }
                                console.log("error al actualizar")
                            })
                        }   

                        setEditando(false)
                    }}>guardar</button>
                    <button onClick={ () => setEditando(false) }>cancelar</button>
                </div>
            </div>
}

export default ModalEditar 