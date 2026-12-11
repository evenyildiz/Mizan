// Yedek: tek dosyalık yedek alma ve geri yükleme.
//  - "Yedek al": telefonda paylaşma menüsü açılır (Dosyalar'a kaydet, mesajla gönder…),
//    bilgisayarda dosya indirilir. Son yedeğin tarihi cihazda hatırlanır.
//  - "Yedekten geri yükle": dosya seçilir, içindekiler özetlenir ve her seferinde
//    "Birleştir" mi "Tamamen değiştir" mi diye sorulur. İkisinden sonra da "Geri al" çıkar.

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Glass } from "../../design/Glass";
import { Icon } from "../../design/Icon";
import { Row } from "../../design/parts";
import { Sheet } from "../../design/Sheet";
import { springPress } from "../../design/motion";
import { COLOR_CHOICES } from "../../design/palettes";
import type { ToastData } from "../../design/Toast";
import { useExpenses } from "../../data/store";
import { backupFileName, mergeBackup, parseBackup, toBackupCsv, type BackupData } from "../../data/backup";
import { todayISO } from "../../data/format";

const dayYear = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", year: "numeric" });
const fmtDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return dayYear.format(new Date(y, m - 1, d));
};

const LAST_KEY = "keto:son-yedek";

function loadLast(): string | null {
  try {
    return localStorage.getItem(LAST_KEY);
  } catch {
    return null;
  }
}

/** "bugün", "dün", "5 gün önce" */
function sinceLabel(iso: string | null) {
  if (!iso) return "Henüz yedek alınmadı";
  const d = new Date(iso);
  const days = Math.round((new Date(todayISO()).getTime() - new Date(todayISO(d)).getTime()) / 86400000);
  if (days <= 0) return "Son yedek: bugün";
  if (days === 1) return "Son yedek: dün";
  return `Son yedek: ${days} gün önce`;
}

async function deliver(file: File): Promise<boolean> {
  // telefonda paylaşma menüsü (Dosyalar'a kaydet vb.), bilgisayarda indirme
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "mizan yedeği" });
      return true;
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return false;
      /* paylaşma olmadıysa indirmeye geç */
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return true;
}

export function BackupRows({ onToast }: { onToast: (t: ToastData) => void }) {
  const { expenses, categories, settings } = useExpenses();
  const [last, setLast] = useState(loadLast);
  const fileInput = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<{ data: BackupData; skipped: number; name: string } | null>(null);
  const [open, setOpen] = useState(false);

  const backup = async () => {
    const csv = toBackupCsv({ expenses, categories, settings });
    const file = new File([csv], backupFileName(), { type: "text/csv" });
    if (!(await deliver(file))) return;
    const now = new Date().toISOString();
    try {
      localStorage.setItem(LAST_KEY, now);
    } catch {
      /* önemli değil */
    }
    setLast(now);
    onToast({ id: "yedek-" + now, text: `Yedek alındı · ${expenses.length} harcama` });
  };

  const pick = async (file: File | undefined) => {
    if (!file) return;
    let text: string;
    try {
      text = await file.text();
    } catch {
      onToast({ id: "oku-" + Date.now(), text: "Dosya okunamadı." });
      return;
    }
    const r = parseBackup(text, (i) => COLOR_CHOICES[(categories.length + i) % COLOR_CHOICES.length]);
    if (!r.ok) {
      onToast({ id: "oku-" + Date.now(), text: r.reason });
      return;
    }
    setPending({ data: r.data, skipped: r.skipped, name: file.name });
    setOpen(true);
  };

  return (
    <>
      <Row icon="export" title="Yedek al" subtitle={sinceLabel(last)} onClick={backup} />
      <Row icon="import" title="Yedekten geri yükle" subtitle="Bir mizan yedek dosyası seç" onClick={() => fileInput.current?.click()} />
      <input
        ref={fileInput}
        type="file"
        accept=".csv,text/csv,text/plain"
        hidden
        onChange={(e) => {
          pick(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <RestoreSheet
        open={open}
        pending={pending}
        onClose={() => setOpen(false)}
        onClosed={() => setPending(null)}
        onToast={onToast}
      />
    </>
  );
}

function RestoreSheet({
  open,
  pending,
  onClose,
  onClosed,
  onToast,
}: {
  open: boolean;
  pending: { data: BackupData; skipped: number; name: string } | null;
  onClose: () => void;
  onClosed: () => void;
  onToast: (t: ToastData) => void;
}) {
  const { expenses, categories, settings, replaceAll } = useExpenses();
  if (!pending) return <Sheet open={false} onClose={onClose} label="Yedekten geri yükle">{null}</Sheet>;

  const { data, skipped } = pending;
  const current = { expenses, categories, settings };
  const merged = mergeBackup(current, data);
  const dates = data.expenses.map((e) => e.date).sort();
  const range = dates.length ? `${fmtDay(dates[0])} – ${fmtDay(dates[dates.length - 1])}` : "";

  const apply = (mode: "merge" | "replace") => {
    const before = replaceAll(mode === "merge" ? merged.data : data);
    onClose();
    onToast({
      id: "geri-" + Date.now(),
      text: mode === "merge" ? `${merged.added} harcama eklendi` : "Yedek geri yüklendi",
      action: { label: "Geri al", run: () => replaceAll(before) },
    });
  };

  return (
    <Sheet open={open} onClose={onClose} onClosed={onClosed} label="Yedekten geri yükle" className="add">
      <div className="add-top">
        <button type="button" className="add-link" onClick={onClose}>Vazgeç</button>
        <span className="add-title">Geri yükle</span>
        <span />
      </div>

      <div className="set-restore-sum">
        <Icon name="import" size={26} weight={1.7} />
        <b>{data.expenses.length} harcama · {data.categories.length} kategori</b>
        <span>{range || "Harcama yok"}</span>
        {skipped > 0 && <span>{skipped} satır okunamadığı için atlandı.</span>}
      </div>

      <p className="add-hint">Şu anki verilerin ne olsun?</p>
      <div className="set-restore-opts">
        <Glass interactive className="set-opt" role="button" onClick={() => apply("merge")}>
          <b>Birleştir</b>
          <span>
            {merged.added > 0
              ? `${merged.added} yeni harcama eklenir. Hiçbir şey silinmez.`
              : "Yedekteki harcamaların hepsi zaten var; eksik kategoriler eklenir."}
          </span>
        </Glass>
        <Glass interactive className="set-opt set-opt-danger" role="button" onClick={() => apply("replace")}>
          <b>Tamamen değiştir</b>
          <span>
            Şu anki {expenses.length} harcama silinir, yerine yedektekiler gelir. Önceki hal cihazda ayrıca saklanır.
          </span>
        </Glass>
      </div>
      <motion.p className="set-restore-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={springPress}>
        İkisinden sonra da birkaç saniye "Geri al" çıkar.
      </motion.p>
    </Sheet>
  );
}
