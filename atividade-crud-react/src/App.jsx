import { useState } from "react";

function App() {
  const [tarefas, setTarefas] = useState(() => JSON.parse(localStorage.getItem("tarefas")) || []);
  const [descricao, setDescricao] = useState("");
  const [indiceEdicao, setIndiceEdicao] = useState(null);

  function atualizarTarefas(novaLista) {
    setTarefas(novaLista);
    localStorage.setItem("tarefas", JSON.stringify(novaLista));
  }

  function salvar(evento) {
    evento.preventDefault();
    if (descricao.trim() === "") return;

    const novaLista = [...tarefas];

    if (indiceEdicao === null) {
      novaLista.push(descricao.trim());
    } else {
      novaLista[indiceEdicao] = descricao.trim();
      setIndiceEdicao(null);
    }

    atualizarTarefas(novaLista);
    setDescricao("");
  }

  function editar(indice) {
    setDescricao(tarefas[indice]);
    setIndiceEdicao(indice);
  }

  function excluir(indice) {
    const novaLista = tarefas.filter((tarefa, posicao) => posicao !== indice);
    atualizarTarefas(novaLista);
    if (indiceEdicao === indice) {
      setDescricao("");
      setIndiceEdicao(null);
    }
  }

  return (
    <main className="caixa">
      <h1>Lista de tarefas</h1>
      <form onSubmit={salvar}>
        <input value={descricao} onChange={(evento) => setDescricao(evento.target.value)} placeholder="Digite uma tarefa" />
        <button type="submit">{indiceEdicao === null ? "Adicionar" : "Salvar"}</button>
      </form>

      {tarefas.length === 0 ? <p className="vazio">Nenhuma tarefa cadastrada.</p> : (
        <ul>
          {tarefas.map((tarefa, indice) => (
            <li key={indice}>
              <span>{tarefa}</span>
              <div className="acoes">
                <button className="editar" onClick={() => editar(indice)}>Editar</button>
                <button className="excluir" onClick={() => excluir(indice)}>Excluir</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
