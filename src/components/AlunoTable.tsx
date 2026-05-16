import type { Aluno } from "../types/aluno";

type AlunoTableProps = {
  alunos: Aluno[];
};

export function AlunoTable({ alunos }: AlunoTableProps) {
  function calcularMedia(aluno: Aluno) {
    // PROBLEMÁTICA INTENCIONAL:
    // Cálculo errado por falta de parênteses.
    // O correto seria: (aluno.nota1 + aluno.nota2 + aluno.nota3) / 3
    return aluno.nota1 + aluno.nota2 + aluno.nota3 / 3;
  }

  function verificarSituacao(media: number) {
    if (media >= 7) {
      return "Aprovado";
    }

    if (media >= 5) {
      return "Recuperação";
    }

    return "Reprovado";
  }

  // PROBLEMÁTICA INTENCIONAL:
  // sort altera o array original recebido por props.
  // Melhor seria usar: [...alunos].sort(...)
  const alunosOrdenados = alunos.sort((a, b) => {
    return calcularMedia(b) - calcularMedia(a);
  });

  return (
    <section className="table-card">
      <h2>Lista de alunos</h2>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Nota 1</th>
            <th>Nota 2</th>
            <th>Nota 3</th>
            <th>Média</th>
            <th>Situação</th>
          </tr>
        </thead>

        <tbody>
          {alunosOrdenados.map((aluno, index) => {
            const media = calcularMedia(aluno);
            const situacao = verificarSituacao(media);

            return (
              // PROBLEMÁTICA INTENCIONAL:
              // Usar index como key pode causar problemas em listas dinâmicas.
              // Melhor: key={aluno.id}
              <tr key={index}>
                <td>{aluno.nome}</td>
                <td>{aluno.nota1}</td>
                <td>{aluno.nota2}</td>
                <td>{aluno.nota3}</td>
                <td>{media.toFixed(2)}</td>
                <td className={situacao === "Aprovado" ? "aprovado" : "reprovado"}>
                  {situacao}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
