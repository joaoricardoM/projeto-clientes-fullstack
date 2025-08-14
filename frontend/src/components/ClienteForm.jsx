import { useEffect, useState } from "react";
import api from "../api";
import Toast from "./Toast";
const UFS = [
  "AC",
  "AL",
  "AM",
  "AP",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MG",
  "MS",
  "MT",
  "PA",
  "PB",
  "PE",
  "PI",
  "PR",
  "RJ",
  "RN",
  "RO",
  "RR",
  "RS",
  "SC",
  "SE",
  "SP",
  "TO",
];
const onlyDigits = (v = "") => v.replace(/\D/g, "");
export default function ClienteForm({
  registro,
  atualizarLista,
  limparSelecao,
}) {
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  useEffect(() => {
    registro ? setForm(registro) : setForm({});
  }, [registro]);
  const on = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const buscarCEP = async () => {
    if (!form.CEP || String(form.CEP).length !== 8) {
      setToast({ msg: "CEP inválido (8 dígitos)", type: "error" });
      return;
    }
    try {
      const { data } = await api.get(`/cep/${form.CEP}`);
      setForm((f) => ({
        ...f,
        Logradouro: data.logradouro || "",
        Bairro: data.bairro || "",
        Cidade: data.localidade || "",
        UF: data.uf || "",
        Complemento: data.complemento || "",
      }));
    } catch {
      setToast({ msg: "Falha ao buscar CEP", type: "error" });
    }
  };
  const salvar = async () => {
    if (!form.Codigo || !form.Nome) {
      setToast({ msg: "Preencha Código e Nome", type: "error" });
      return;
    }
    setSaving(true);
    try {
      if (form.ID) await api.put(`/clientes/${form.ID}`, form);
      else await api.post(`/clientes`, form);
      setToast({ msg: "Salvo com sucesso", type: "success" });
      setForm({});
      limparSelecao?.();
      atualizarLista();
    } catch {
      setToast({ msg: "Erro ao salvar", type: "error" });
    } finally {
      setSaving(false);
    }
  };
  const cancelar = () => {
    setForm({});
    limparSelecao?.();
  };
  return (
    <>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      <div className="form-grid">
        <div className="col-3">
          <input
            className="input"
            name="Codigo"
            placeholder="Código"
            value={form.Codigo || ""}
            onChange={on}
          />
        </div>
        <div className="col-4">
          <input
            className="input"
            name="Nome"
            placeholder="Nome"
            value={form.Nome || ""}
            onChange={on}
          />
        </div>
        <div className="col-2">
          <input
            className="input"
            name="CEP"
            placeholder="CEP"
            value={form.CEP || ""}
            onChange={(e) =>
              setForm({ ...form, CEP: onlyDigits(e.target.value).slice(0, 8) })
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                buscarCEP();
              }
            }}
            onBlur={buscarCEP}
          />
        </div>
        <div className="col-3">
          <input
            className="input"
            name="Logradouro"
            placeholder="Logradouro"
            value={form.Logradouro || ""}
            onChange={on}
          />
        </div>
        <div className="col-3">
          <input
            className="input"
            name="Bairro"
            placeholder="Bairro"
            value={form.Bairro || ""}
            onChange={on}
          />
        </div>
        <div className="col-3">
          <input
            className="input"
            name="Cidade"
            placeholder="Cidade"
            value={form.Cidade || ""}
            onChange={on}
          />
        </div>
        <div className="col-2">
          <select
            className="input"
            name="UF"
            value={form.UF || ""}
            onChange={on}
          >
            <option value="">UF</option>
            {UFS.map((uf) => (
              <option key={uf} value={uf}>
                {uf}
              </option>
            ))}
          </select>
        </div>
        <div className="col-4">
          <input
            className="input"
            name="Complemento"
            placeholder="Complemento"
            value={form.Complemento || ""}
            onChange={on}
          />
        </div>
      </div>
      <div className="form-actions">
        <button className="btn btn-primary" disabled={saving} onClick={salvar}>
          {form.ID ? "Atualizar" : "Salvar"}
        </button>
        {form.ID && (
          <button className="btn" onClick={cancelar}>
            Cancelar
          </button>
        )}
      </div>
    </>
  );
}
