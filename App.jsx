// Biblioteca de Livros de Tecnologia

import React, {useState} from 'react';
import Form from './components/Form';
import List from './components/List';
import './App.css';

/* const Livros = [
    {
        id: 1,
        titulo: "O Projeto Fênix",
        autor: "Gene Kim, Kevin Behr, George Spafford",
        categoria: "Tecnologia",
        classificacao: 14
    },

    {
        id: 2,
        titulo: "O Projeto Unicórnio",
        autor: "Gene Kim, Kevin Behr, George Spafford",
        categoria: "Tecnologia",
        classificacao: 14
    },

    {
        id: 3,
        titulo: "Entendendo Algoritmos",
        autor: "Aditya Y. Bhargava",
        categoria: "Tecnologia",
        classificacao: 14
    },

    {
        id: 4,
        titulo: "Tecnologia da Informação: Uma Abordagem Diferencial",
        autor: "Daniel Maren",
        categoria: "Tecnologia",
        classificacao: 12
    }
] */

/* export default function App() {
    return (
        <div className="App">
        <h1 className="titulo-do-site">Biblioteca Tech</h1>


        <section className="booklist">
            {Livros.map(livro => (
                <LivroDetalhes key={livro.id} livro={livro} />
            ))}
        </section>
        </div>
    );
} */

export default function App() {
  const [livros, setLivros] = useState([
    { id: 1, titulo: "O Projeto Fênix", autor: "Gene Kim", categoria: "Tecnologia" },
    { id: 2, titulo: "Entendendo Algoritmos", autor: "Aditya Bhargava", categoria: "Tecnologia" },
    { id: 3, titulo: "O Projeto Unicórnio", autor: "Gene Kim", categoria: "Tecnologia" }, 
    { id: 4, titulo: "Tecnologia da Informação: Uma Abordagem Diferencial", autor: "Daniel Maren", categoria: "Tecnologia"}
  ]);

  function adicionarLivro(novoLivro) {
    setLivros([...livros, { id: Date.now(), ...novoLivro }]);
  }

  function removerLivro(id) {
    setLivros(livros.filter(livro => livro.id !== id));
  }

  return (
    <div className="App">
      <h1 className="titulo-do-site">📚 Biblioteca Tech</h1>
      <Form onAdicionar={adicionarLivro} />
      <List livros={livros} onRemover={removerLivro} />
    </div>
  );
}