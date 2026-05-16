import type { Aluno } from "../types/aluno";

type ResumoTurmaProps = {
  alunos: Aluno[];
};

export function ResumoTurma({ alunos }: ResumoTurmaProps) {
  function calcularMedia(aluno: Aluno) {
    // PROBLEMÁTICA INTENCIONAL:
    // Mesmo erro de cálculo repetido em outro componente.
    // Também existe duplicação de regra de negócio.
    return aluno.nota1 + aluno.nota2 + aluno.nota3 / 3;
  }

  const totalAlunos = alunos.length;

  const aprovados = alunos.filter((aluno) => calcularMedia(aluno) >= 7).length;

  const reprovados = alunos.filter((aluno) => calcularMedia(aluno) < 5).length;

  const recuperacao = alunos.filter((aluno) => {
    const media = calcularMedia(aluno);
    return media >= 5 && media < 7;
  }).length;

  return (
    <section className="resumo-grid">
      <div className="resumo-card">
        <span>Total de alunos</span>
        <strong>{totalAlunos}</strong>
      </div>

      <div className="resumo-card aprovado-card">
        <span>Aprovados</span>
        <strong>{aprovados}</strong>
      </div>

      <div className="resumo-card recuperacao-card">
        <span>Recuperação</span>
        <strong>{recuperacao}</strong>
      </div>

      <div className="resumo-card reprovado-card">
        <span>Reprovados</span>
        <strong>{reprovados}</strong>
      </div>
    </section>
  );
}
