//Atividade: criar pagina de vagas, seguindo identidade visual do site
import './main.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Vagas() {
    const [vagas, setVagas] = useState([]);

    useEffect(() => {
      const buscarVagas = async () => {
        try {
          const res = await axios.get('http://localhost:5000/vagas');
          console.log("vagas carregadas: ", res.data)
          setVagas(res.data);
        } catch (err) {
          console.log("erro ao buscar vagas: ", err)
        }
      }
      buscarVagas();
    }, []);

    return (
      <div className="grid-container">
        <header className="header">
          <h2 style={{margin: 0, color: '#333'}}>Vagas Disponiveis</h2>
        </header>
        <aside className="sidebar">
          <h3 style={{padding: '10px', color: 'white'}}>Menu</h3>
          <nav className="menuNav">
            <Link to="/" className="menuLink">Inicio</Link>
            <Link to="/home" className="menuLink">Posts</Link>
            <Link to="/vagas" className="menuLink">Vagas</Link>
          </nav>
        </aside>
        <main className="content">
          <h2>Vagas Abertas</h2>
          
          {vagas.length === 0 && <p>Nenhuma vaga encontrada...</p>}

          {vagas.map((vaga) => (
            <div className="cardVaga" key={vaga.id}>
              <h3>{vaga.titulo}</h3>
              <p>{vaga.descricao}</p>
              <div className="vagaInfo">
                <span><strong>Salario:</strong> R$ {vaga.salario.toFixed(2)}</span>
                <span><strong>Data Limite:</strong> {vaga.dataLimite}</span>
              </div>
            </div>
          ))}
        </main>
      </div>
    );
  }
  
  export default Vagas;