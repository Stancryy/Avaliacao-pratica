//Atividade: Gerar landing Page e links/botoes para cadastro, login e vagas, ao logar ir para HomePage (utilizem o menu lateral)
//ao logar salvar e utilizar o JWT token
import './main.css';
import { useState } from 'react';
import PopUp from '../components/popUp.js';
import { Link, useNavigate } from 'react-router-dom';

function Main() {
  const [showPopUp, setShowPopUp] = useState(false);
  const navigate = useNavigate();

  const abrirLogin = () => {
    setShowPopUp(true)
  }

  const fecharLogin = () => {
    setShowPopUp(false)
    const token = localStorage.getItem('jwtToken');
    if(token){
      navigate('/home');
    }
  }

  return (
    <div className="grid-container">
      <header className="header">
        <h2 style={{margin: 0, color: '#333'}}>Bem-vindo ao Site</h2>
        <button className="logButton" onClick={abrirLogin}>Login</button>
      </header>
      <aside className="sidebar">
        <h3 style={{padding: '10px', color: 'white'}}>Menu</h3>
        <nav className="menuNav">
          <Link to="/registrar" className="menuLink">Cadastro</Link>
          <Link to="/vagas" className="menuLink">Vagas</Link>
          <button className="menuLink" onClick={abrirLogin} style={{background:'none', border:'none', color:'white', cursor:'pointer', textAlign:'left', padding:'10px', fontSize:'16px'}}>Login</button>
        </nav>
      </aside>
      <main className="content">
        <PopUp showPopUp={showPopUp} closePopUp={fecharLogin}>
        </PopUp>

        <div className="landing">
          <h1>Pagina Inicial</h1>
          <p>Faça login para acessar os posts ou confira as vagas disponiveis!</p>
          <div style={{display:'flex', gap:'15px', marginTop:'20px'}}>
            <button className="landingBtn" onClick={abrirLogin}>Fazer Login</button>
            <Link to="/registrar"><button className="landingBtn">Criar Conta</button></Link>
            <Link to="/vagas"><button className="landingBtn">Ver Vagas</button></Link>
          </div>
        </div>

      </main>
    </div>
  );
}

export default Main;
