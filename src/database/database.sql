CREATE DATABASE bd_biblioteca;
USE bd_biblioteca;

CREATE TABLE autores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    nacionalidade VARCHAR(50),
    data_nascimento DATE,
    biografia TEXT
);

CREATE TABLE livros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(150) NOT NULL,
    ano_publicacao INT,
    genero VARCHAR(50),
    isbn VARCHAR(20) UNIQUE,
    autor_id INT,
    FOREIGN KEY (autor_id) REFERENCES autores(id)
);