import { useEffect, useState } from "react";
import api from "./api";
import ClienteForm from "./components/ClienteForm";
import ClienteList from "./components/ClienteList";

const clean = (o) =>
  Object.fromEntries(
    Object.entries(o).filter(([, v]) => v !== "" && v != null)
  );

export default function App() {
  const [filtros, setFiltros] = useState({
    codigo: "",
    nome: "",
    cidade: "",
    cep: "",
  });
  const [sort, setSort] = useState({ by: "ID", dir: "desc" });
  const [meta, setMeta] = useState({
    page: 1,
    pageCount: 1,
    total: 0,
    sortBy: "ID",
    sortDir: "desc",
  });
  const [clientes, setClientes] = useState([]);
  const [selecionado, setSelecionado] = useState(null);
  const [erro, setErro] = useState("");
  const limit = 10;

  const carregar = async (page = meta.page) => {
    try {
      const params = {
        ...clean(filtros),
        page,
        limit,
        sortBy: sort.by,
        sortDir: sort.dir,
      };
      const { data } = await api.get("/clientes", { params });
      setClientes(data.data);
      setMeta({
        page: data.page,
        pageCount: data.pageCount,
        total: data.total,
        sortBy: sort.by,
        sortDir: sort.dir,
      });
      setErro("");
    } catch (e) {
      console.error(e);
      setErro("Falha ao carregar clientes");
    }
  };

  useEffect(() => {
    carregar(1);
  }, []);

  const aplicarFiltro = () => carregar(1);
  const limparFiltro = () => {
    const v = { codigo: "", nome: "", cidade: "", cep: "" };
    setFiltros(v);
    setSort({ by: "ID", dir: "desc" });
    carregar(1);
  };
  const onSort = (key) =>
    setSort((s) => {
      const next = {
        by: key,
        dir: s.by === key && s.dir === "asc" ? "desc" : "asc",
      };
      setTimeout(() => carregar(1), 0);
      return next;
    });

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="title">Cadastro de Clientes</h1>
          <p className="subtitle">CRUD + filtros: Código, Nome, Cidade e CEP</p>
        </div>
        {meta?.total > 0 && (
          <div className="subtitle">{meta.total} resultados</div>
        )}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <h3 className="card-title">Filtros</h3>
          {erro && <span style={{ color: "#f87171" }}>{erro}</span>}
        </div>
        <div className="card-body">
          <div className="filters">
            <div className="col-3">
              <input
                className="input"
                placeholder="Filtrar por Código"
                value={filtros.codigo}
                onChange={(e) =>
                  setFiltros({ ...filtros, codigo: e.target.value })
                }
              />
            </div>
            <div className="col-3">
              <input
                className="input"
                placeholder="Filtrar por Nome"
                value={filtros.nome}
                onChange={(e) =>
                  setFiltros({ ...filtros, nome: e.target.value })
                }
              />
            </div>
            <div className="col-3">
              <input
                className="input"
                placeholder="Filtrar por Cidade"
                value={filtros.cidade}
                onChange={(e) =>
                  setFiltros({ ...filtros, cidade: e.target.value })
                }
              />
            </div>
            <div className="col-2">
              <input
                className="input"
                placeholder="Filtrar por CEP"
                value={filtros.cep}
                onChange={(e) =>
                  setFiltros({ ...filtros, cep: e.target.value })
                }
              />
            </div>
            <div className="actions">
              <button className="btn btn-primary" onClick={aplicarFiltro}>
                Filtrar
              </button>
              <button className="btn" onClick={limparFiltro}>
                Limpar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <h3 className="card-title">
            {selecionado ? `Editar cliente #${selecionado.ID}` : "Novo cliente"}
          </h3>
        </div>
        <div className="card-body">
          <ClienteForm
            registro={selecionado}
            limparSelecao={() => setSelecionado(null)}
            atualizarLista={() => carregar(meta.page)}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Resultados</h3>
        </div>
        <div className="card-body">
          <ClienteList
            clientes={clientes}
            meta={{ ...meta, sortBy: sort.by, sortDir: sort.dir }}
            onEditar={(c) => setSelecionado(c)}
            atualizarLista={() => carregar(meta.page)}
            onPageChange={(p) => carregar(p)}
            onSort={onSort}
          />
        </div>
      </div>
    </div>
  );
}
