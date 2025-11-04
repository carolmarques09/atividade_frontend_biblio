import React from "react";
import styles from './LivroDetalhes.module.css';

export default function LivroDetalhes({livro}) {
    return (
        <article className={styles.card}>
            <header className={styles.header}>
                <h2 className={styles.title}>{livro.titulo} {livro.autor}</h2>
                <span className={styles.categoria}>{livro.categoria}</span>
            </header>
        </article>
    )
}