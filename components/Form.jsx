import React, { useState } from "react";
import "./Form.css";

export default function Form({ onAdicionar }) {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [categoria, setCategoria] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!titulo || !autor || !categoria) return alert("Preencha todos os campos!");
    onAdicionar({ titulo, autor, categoria });
    setTitulo("");
    setAutor("");
    setCategoria("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <input
        className="input"
        type="text"
        placeholder="Autor"
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
      />
      <input
        className="input"
        type="text"
        placeholder="Categoria"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      />
      <button className="botao" type="submit">Adicionar</button>
    </form>
  );
}