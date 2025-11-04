import React from "react";
import "./List.css";

export default function List({ livros, onRemover }) {
  return (
    <div className="lista">
      {livros.length === 0 ? (
        <p className="vazio">Nenhum livro adicionado ainda.</p>
      ) : (
        livros.map((livro) => (
          <div key={livro.id} className="item">
            <h3>{livro.titulo}</h3>
            <p><strong>Autor:</strong> {livro.autor}</p>
            <p><strong>Categoria:</strong> {livro.categoria}</p>
            <button onClick={() => onRemover(livro.id)}>Remover</button>
          </div>
        ))
      )}
    </div>
  );
}