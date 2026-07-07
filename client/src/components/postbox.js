//Atividade: limitar numero de likes do usuario, Alimentar post com dados do backend/banco
import { BiLike } from "react-icons/bi";
import "./postbox.css"
import { useState } from "react";
import axios from "axios";

function PostBox({ id, titulo, texto, curtidas, minhaCurtida, nomeAutor }){
    const [likes, setLikes] = useState(curtidas);
    const [jaCurtiu, setJaCurtiu] = useState(minhaCurtida);

    const curtir = async () => {
        if(jaCurtiu){
            alert("Voce ja curtiu esse post!")
            return;
        }

        try {
            const res = await axios.put('http://localhost:5000/posts/' + id + '/curtir');
            console.log("curtiu post: ", res.data)
            setLikes(res.data.curtidas);
            setJaCurtiu(true);
        } catch (error) {
            console.log("erro ao curtir: ", error)
        }
    }

    return(
        <div className="title">{titulo}
         {nomeAutor && <span style={{fontSize: '12px', color: 'gray'}}> - por {nomeAutor}</span>}
         <div className="corpo"> 
            <p>{texto}</p>
            </div>
         <footer> 
            <p>  
            <BiLike 
                className="btnLike" 
                onClick={curtir}
                style={jaCurtiu ? {color: 'blue'} : {}}
            /> 
            {likes} 
         
            </p>
         </footer>
        </div>
    );
}
export default PostBox;