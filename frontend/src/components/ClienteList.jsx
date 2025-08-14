import { useState } from "react";
import api from "../api";
import ConfirmDialog from "./ConfirmDialog";
import Pagination from "./Pagination";
export default function ClienteList({
  clientes,
  meta,
  onEditar,
  atualizarLista,
  onPageChange,
  onSort,
}) {
  const [confirm, setConfirm] = useState({ open: false, id: null, nome: "" });
  const askDelete = (item) =>
    setConfirm({ open: true, id: item.ID, nome: item.Nome || item.Codigo });
  const doDelete = async () => {
    try {
      await api.delete(`/clientes/${confirm.id}`);
      setConfirm({ open: false, id: null, nome: "" });
      atualizarLista();
    } catch (e) {
      alert("Erro ao excluir.");
    }
  };
  if (!clientes?.length)
    return <div className="empty">Nenhum cliente encontrado</div>;
  const th = (key, label) => (
    <th onClick={() => onSort?.(key)}>
      {label}
      {meta?.sortBy === key ? (meta.sortDir === "asc" ? " ↑" : " ↓") : ""}
    </th>
  );
  return (
    <>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {th("ID", "ID")}
              {th("Codigo", "Código")}
              {th("Nome", "Nome")}
              {th("Cidade", "Cidade")}
              {th("CEP", "CEP")}
              <th className="center" style={{ textAlign: 'center' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.ID}>
                <td>{c.ID}</td>
                <td>{c.Codigo}</td>
                <td>{c.Nome}</td>
                <td>{c.Cidade}</td>
                <td>{c.CEP}</td>
                <td className="center">
                  <button
                    className="btn"
                    style={{ marginRight: 8 }}
                    onClick={() => onEditar(c)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => askDelete(c)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination
        page={meta?.page || 1}
        pageCount={meta?.pageCount || 1}
        onChange={onPageChange}
      />
      <ConfirmDialog
        open={confirm.open}
        title="Excluir cliente"
        message={`Deseja excluir "${confirm.nome}"?`}
        confirmText="Excluir"
        onConfirm={doDelete}
        onCancel={() => setConfirm({ open: false, id: null, nome: "" })}
      />
    </>
  );
}
