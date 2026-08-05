//Atividade: Incluir campo necessario para integração com backend e registrar 2 usuarios novos
import { useState } from "react";
import "./register.css";
import api from "../api";

function Registrar() {
    const [nome, setNome] = useState('');
    const [idade, setIdade] = useState(0);
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const tamanhoSenha = senha.length >= 8;

    const manipularNome = (e) => { 
        setNome(e.target.value);
        console.log(nome)
    };
    const manipularIdade = (e) => {
        setIdade(e.target.value);
        console.log(idade)
    };
    const manipularEmail = (e) => {
        setEmail(e.target.value);
        console.log(email)
    };
    const manipularSenha = (e) => {
        setSenha(e.target.value);
        console.log(senha)
    };

    const manipularBotao = async (e) => {
        if (e) e.preventDefault();
        try {
            const response = await
                api.post('/registrar', {
                    nome: nome,
                    idade: Number(idade) || 0,
                    email: email,
                    senha: senha,
                    confirma_senha: senha,
                })
            console.log("usuario criado: ", response.data)
            alert("Usuario criado com sucesso!")
        }
        catch (e) { 
            console.log("erro no registro: ", e)
            const mensagemErro = e.response?.data?.detalhes || e.response?.data?.erro || e.message || "Erro ao registrar, tente novamente";
            alert("Erro: " + mensagemErro);
        }
    }

    return (
        <form className="formRegistro" onSubmit={manipularBotao}>Registrar novo usuário
            <label className="labelRegistro">Nome</label>
            <input className="inputRegistro" onChange={manipularNome}></input>
            <label className="labelRegistro">Idade</label>
            <input className="inputRegistro" onChange={manipularIdade}></input>
            <label className="labelRegistro" >E-mail</label>
            <input className="inputRegistro" onChange={manipularEmail}></input>
            <label className="labelRegistro">Senha</label>
            <input className="inputRegistro" type="password" onChange={manipularSenha}></input>
            <label className="labelRegistro">
                <input
                    type="checkbox"
                    checked={tamanhoSenha}
                    readOnly
                />
                minimo 8 caracteres
            </label>
            <button type="submit" className="buttonRegistro"> Enviar </button>
        </form>
    )
}

export default Registrar;