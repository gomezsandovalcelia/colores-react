import { useContext } from "react"
import Contexto from "./Contexto"

function ModalBorrar({id,borrarColor,setBorrando}){
    let { token } = useContext(Contexto)
    return <div className="modal-borrar modal-visible">
                <div className="modal">
                    <button onClick={ () => {
                        fetch("https://sistema-colores-czha.onrender.com/borrar/" + id, {
                            method : "DELETE",
                            headers : {
                                "Authorization": "Bearer " + token
                            }
                        })
                        .then(res => {
                            if(res.status == 204){
                                return borrarColor(id)
                            }
                        })
                    } }>borrar</button>
                    <button onClick={ () => setBorrando(false) }>cancelar</button>
                </div>
            </div>
}

export default ModalBorrar 