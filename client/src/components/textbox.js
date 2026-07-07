//Atividade: Enviar Dados pela requisição web HTTP
import { useState } from "react";
import "./textbox.css"
import axios from "axios";

function TextBox({ onPostCriado }){
    const [textValue, setText] = useState('');
    const [titulo, setTitulo] = useState('');

    const handleChange = (event) => {
        setText(event.target.value);
      };
    const handleTitulo = (event) => {
        setTitulo(event.target.value);
      };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const token = localStorage.getItem('jwtToken');
            const res = await axios.post('http://localhost:5000/posts', {
                titulo: titulo,
                texto: textValue
            }, {
                headers: {
                    Authorization: 'Bearer ' + token
                }
            })
            console.log("post criado: ", res.data)
            setTitulo('');
            setText('');
            if(onPostCriado){
                onPostCriado();
            }
        } catch (error) {
            console.log("erro ao criar post: ", error)
            alert("Erro ao criar post. Voce esta logado?")
        }
    };
    return(
        <form onSubmit={handleSubmit}>
        <input className="inputTitulo" placeholder="Titulo do post" value={titulo} onChange={handleTitulo}></input>
        <p></p>
        <textarea className="textbox" placeholder="Digite aqui" cols={30} rows={5} value={textValue} onChange={handleChange}>
        </textarea>
        <p></p>
        <button type="submit"> Enviar</button>
        </form>
    );
}

export default TextBox;