import { useState } from "react";
import type { Aluno } from "../types/aluno";

type AlunoFormProps = {
  onAddAluno: (aluno: Aluno) => void;
};

export function AlunoForm({ onAddAluno }: AlunoFormProps) {
  const [nome, setNome] = useState("");
  const [nota1, setNota1] = useState("");
  const [nota2, setNota2] = useState("");
  const [nota3, setNota3] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    // PROBLEMÁTICA INTENCIONAL:
    // Não existe validação de nome vazio, nota vazia, nota menor que 0 ou maior que 10.
    const novoAluno: Aluno = {
      // PROBLEMÁTICA INTENCIONAL:
      // Math.random() não é uma boa estratégia para IDs em aplicações reais.
      id: Math.random(),
      nome,
      nota1: Number(nota1),
      nota2: Number(nota2),
      nota3: Number(nota3),
    };

    onAddAluno(novoAluno);

    setNome("");
    setNota1("");
    setNota2("");
    setNota3("");
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Cadastrar aluno</h2>

      <div className="form-group">
        <label>Nome do aluno</label>
        <input
          type="text"
          placeholder="Digite o nome"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />
      </div>

      <div className="notas-grid">
        <div className="form-group">
          <label>Nota 1</label>
          <input
            type="number"
            value={nota1}
            onChange={(event) => setNota1(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Nota 2</label>
          <input
            type="number"
            value={nota2}
            onChange={(event) => setNota2(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Nota 3</label>
          <input
            type="number"
            value={nota3}
            onChange={(event) => setNota3(event.target.value)}
          />
        </div>
      </div>

      <button type="submit">Adicionar aluno</button>
    </form>
  );
}
