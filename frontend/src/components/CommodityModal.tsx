import { useEffect, useMemo, useState } from "react";

type CommodityModalProps = {
  isOpen: boolean;
  onClose: () => void;
  classes?: string[];
};

const COMMODITY_DICTIONARY: Record<
  string,
  { nameId: string; category: "buah" | "sayur" | "umbi" }
> = {
  apple: { nameId: "Apel", category: "buah" },
  banana: { nameId: "Pisang", category: "buah" },
  cherry: { nameId: "Ceri", category: "buah" },
  grape: { nameId: "Anggur", category: "buah" },
  green_orange: { nameId: "Jeruk Hijau", category: "buah" },
  kiwi: { nameId: "Kiwi", category: "buah" },
  mango: { nameId: "Mangga", category: "buah" },
  melon: { nameId: "Melon", category: "buah" },
  orange: { nameId: "Jeruk", category: "buah" },
  peach: { nameId: "Persik", category: "buah" },
  pear: { nameId: "Pir", category: "buah" },
  pineapple: { nameId: "Nanas", category: "buah" },
  pomegranate: { nameId: "Delima", category: "buah" },
  strawberry: { nameId: "Stroberi", category: "buah" },
  watermelon: { nameId: "Semangka", category: "buah" },
  bitter_gourd: { nameId: "Pare", category: "sayur" },
  bottle_gourd: { nameId: "Labu Air", category: "sayur" },
  cabbage: { nameId: "Kubis", category: "sayur" },
  capsicum: { nameId: "Paprika", category: "sayur" },
  cauliflower: { nameId: "Kembang Kol", category: "sayur" },
  cucumber: { nameId: "Mentimun", category: "sayur" },
  eggplant: { nameId: "Terong", category: "sayur" },
  maize: { nameId: "Jagung", category: "sayur" },
  okra: { nameId: "Okra", category: "sayur" },
  peas: { nameId: "Kacang Polong", category: "sayur" },
  tomato: { nameId: "Tomat", category: "sayur" },
  beetroot: { nameId: "Bit Merah", category: "umbi" },
  carrot: { nameId: "Wortel", category: "umbi" },
  chilli: { nameId: "Cabai", category: "umbi" },
  coconut: { nameId: "Kelapa", category: "umbi" },
  ginger: { nameId: "Jahe", category: "umbi" },
  onion: { nameId: "Bawang", category: "umbi" },
  potato: { nameId: "Kentang", category: "umbi" },
  radish: { nameId: "Lobak", category: "umbi" },
  turnip: { nameId: "Turnip", category: "umbi" },
};

const CATEGORY_TITLES = {
  buah: "Buah-buahan",
  sayur: "Sayuran & Polong",
  umbi: "Umbi, Bumbu & Rempah",
};

export function CommodityModal({ isOpen, onClose, classes }: CommodityModalProps) {
  const [filter, setFilter] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const allCommodities = useMemo(() => {
    const list = classes && classes.length > 0 ? classes : Object.keys(COMMODITY_DICTIONARY);
    return list.map((key) => {
      const lower = key.toLowerCase();
      const info = COMMODITY_DICTIONARY[lower] ?? {
        nameId: lower.replace(/_/g, " "),
        category: "sayur" as const,
      };
      return {
        key: lower,
        nameEn: key.replace(/_/g, " "),
        nameId: info.nameId,
        category: info.category,
      };
    });
  }, [classes]);

  const filtered = useMemo(() => {
    const query = filter.trim().toLowerCase();
    if (!query) return allCommodities;
    return allCommodities.filter(
      (c) =>
        c.nameEn.toLowerCase().includes(query) ||
        c.nameId.toLowerCase().includes(query) ||
        c.category.includes(query),
    );
  }, [allCommodities, filter]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="modal-title">Katalog 35 Komoditas Terverifikasi</h2>
            <p>Target deteksi model produksi YOLO11m dengan lokalisasi bahasa Indonesia.</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Tutup katalog">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            placeholder="Cari komoditas (misal: tomat, jeruk, potato)..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            autoFocus
          />
        </div>

        <div className="modal-body">
          {(["buah", "sayur", "umbi"] as const).map((cat) => {
            const items = filtered.filter((i) => i.category === cat);
            if (items.length === 0) return null;
            return (
              <div key={cat} className="commodity-group">
                <h3>{CATEGORY_TITLES[cat]} <span>({items.length})</span></h3>
                <div className="commodity-grid">
                  {items.map((item) => (
                    <div key={item.key} className="commodity-item">
                      <span className="commodity-id">{item.nameId}</span>
                      <span className="commodity-en">{item.nameEn}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="commodity-empty">Tidak ada komoditas yang cocok dengan kata kunci &quot;{filter}&quot;.</p>
          )}
        </div>

        <div className="modal-footer">
          <span>Model: <strong>fruit_veg_yolo11m.pt</strong> · Total: <strong>{allCommodities.length} kelas</strong></span>
          <button type="button" className="button button-quiet" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
