type StoryStep = {
  step: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
};

const STORY_STEPS: readonly StoryStep[] = [
  {
    step: "01 / PEMOTRETAN",
    title: "Bidik Dompolan Jelas",
    description:
      "Ambil foto cabang kopi dari jarak 20–40 cm dengan cahaya merata agar warna kulit ceri terbaca tanpa bayangan pekat.",
    imageUrl: "/media/story/step-1.jpg",
    imageAlt: "Petani kopi memeriksa dompolan ceri di kebun",
  },
  {
    step: "02 / DETEKSI YOLOV8S",
    title: "Pindai Lima Fase Ceri",
    description:
      "Model CherryPicker YOLOv8s menandai ceri mentah, mengkal, matang, lewat matang, dan berpenyakit pada resolusi 640px.",
    imageUrl: "/media/story/step-2.jpg",
    imageAlt: "Buah ceri kopi di cabang pohon siap dianalisis",
  },
  {
    step: "03 / ACTION VIEW",
    title: "Sortir Cepat di Ranting",
    description:
      "Aktifkan Action View untuk menyembunyikan buah mentah sehingga hanya target petik dan buah cacat yang disorot.",
    imageUrl: "/media/story/step-3.jpg",
    imageAlt: "Keranjang hasil panen ceri kopi pilihan yang sudah disortir",
  },
  {
    step: "04 / BATAS JUJUR",
    title: "Khusus Buah di Ranting",
    description:
      "Dilatih pada 11.000+ citra cabang kopi; bukan untuk menilai biji hijau kering, gabah, atau hasil sangrai di drum.",
    imageUrl: "/media/story/step-4.jpg",
    imageAlt: "Mesin roaster biji kopi di ruang sangrai",
  },
];

export function WorkflowStory() {
  return (
    <section className="workflow-story" id="alur">
      <div className="workflow-story__inner">
        <div className="workflow-story__head">
          <div>
            <span className="apoc-lbl">03 / ALUR KERJA LAPANGAN</span>
            <h2>DARI RANTING KEBUN KE KEPUTUSAN PETIK.</h2>
          </div>
          <a className="apoc-btn apoc-btn--cream apoc-btn--sm" href="#studio">
            Buka Studio Inspeksi
          </a>
        </div>

        <div className="workflow-story__grid">
          {STORY_STEPS.map((item) => (
            <article key={item.step} className="tl-card">
              <div className="tl-card__img">
                <img src={item.imageUrl} alt={item.imageAlt} loading="lazy" />
              </div>
              <div className="tl-card__body">
                <span className="tl-card__step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
