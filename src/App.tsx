import { useState } from "react";
import { alunosIniciais } from "./data/alunos";
import type { Aluno } from "./types/aluno";
import { AlunoForm } from "./components/AlunoForm";
import { AlunoTable } from "./components/AlunoTable";
import { ResumoTurma } from "./components/ResumoTurma";
import "./styles.css";

function App() {
  const [alunos, setAlunos] = useState<Aluno[]>(alunosIniciais);

  function adicionarAluno(aluno: Aluno) {
    // PROBLEMÁTICA INTENCIONAL:
    // Poderia usar atualização funcional:
    // setAlunos((alunosAtuais) => [...alunosAtuais, aluno]);
    setAlunos([...alunos, aluno]);
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Calculadora de Notas</h1>
        <p>
          Sistema simples para calcular médias e situações dos alunos.
          O projeto contém problemas intencionais para prática de correção e refatoração.
        </p>
      </header>

      <ResumoTurma alunos={alunos} />

      <AlunoForm onAddAluno={adicionarAluno} />

      <AlunoTable alunos={alunos} />
    </main>
  );
}

export default App;
