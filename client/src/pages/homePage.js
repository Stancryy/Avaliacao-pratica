//Atividade: Refatorar para ser a pagina inicial pós login com os posts e criar post
import './main.css';
import PostBox from '../components/postbox.js';
import TextBox from '../components/textbox.js';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

function HomePage() {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    const buscarPosts = async () => {
      try {
        const res = await api.get('/posts');
        console.log("posts carregados: ", res.data)
        setPosts(res.data);
      } catch (err) {
        console.log("erro ao buscar posts: ", err)
      }
    }

    useEffect(() => {
      const token = localStorage.getItem('jwtToken');
      if(!token){
        navigate('/');
        return;
      }
      buscarPosts();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fazerLogout = () => {
      localStorage.removeItem('jwtToken');
      navigate('/');
    }

    return (
      <div className="grid-container">
      <header className="header">
        <h2 style={{margin: 0, color: '#333'}}>Pagina de Posts</h2>
        <button className="logButton" onClick={fazerLogout}>Logout</button>
      </header>
      <aside className="sidebar">
        <h3 style={{padding: '10px', color: 'white'}}>Menu</h3>
        <nav className="menuNav">
          <Link to="/home" className="menuLink">Posts</Link>
          <Link to="/vagas" className="menuLink">Vagas</Link>
        </nav>
      </aside>
      <main className="content">
        <TextBox onPostCriado={buscarPosts}></TextBox>

        {posts.map((post) => (
          <PostBox 
            key={post.id}
            id={post.id}
            titulo={post.titulo}
            texto={post.texto}
            curtidas={post.curtidas}
            minhaCurtida={post.minhaCurtida}
            nomeAutor={post.autor ? post.autor.nome : 'Desconhecido'}
          />
        ))}

      </main>
    </div>
    );
  }
  
  export default HomePage;