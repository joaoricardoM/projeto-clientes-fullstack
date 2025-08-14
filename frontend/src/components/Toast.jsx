import { useEffect, useState } from "react";
export default function Toast({ msg, type = "info", onClose, ms = 2500 }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => {
      setOpen(false);
      onClose?.();
    }, ms);
    return () => clearTimeout(t);
  }, [ms, onClose]);
  if (!open) return null;
  return <div className={"toast " + type}>{msg}</div>;
}
