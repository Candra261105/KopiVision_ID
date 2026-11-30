import { useEffect, useRef, useState } from "react";
import { deteksiGambar, mintaPenjelasanAI } from "../api";
import {
  FOTO_CONTOH,
  ambilInfoFase,
  ringkasPanen,
  saringDeteksi,
  type ModeTampilan,
} from "../lib/faseCeri";
import type { HasilDeteksi, PenjelasanAI, ResponsPrediksi } from "../tipe";
import { KanvasDeteksi } from "./KanvasDeteksi";

type ModeInput = "unggah" | "kamera";

export function StudioDeteksi() {
  const [modeInput, setModeInput] = useState<ModeInput>("unggah");
  const [modeTampilan, setModeTampilan] = useState<ModeTampilan>("semua");
  const [varianGambar, setVarianGambar] = useState<"terkoreksi" | "asli">("terkoreksi");
  const [sedangSeret, setSedangSeret] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const [idContohAktif, setIdContohAktif] = useState<string | null>(null);
  const [galat, setGalat] = useState<string | null>(null);
  const [prediksi, setPrediksi] = useState<ResponsPrediksi | null>(null);
  const [idDipilih, setIdDipilih] = useState<number | null>(null);
  const [penjelasanAI, setPenjelasanAI] = useState<PenjelasanAI | null>(null);
  const [sibukAI, setSibukAI] = useState(false);

  const [kameraAktif, setKameraAktif] = useState(false);
  const [galatKamera, setGalatKamera] = useState<string | null>(null);

  const inputBerkasRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const contohAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      contohAbortRef.current?.abort();
      abortRef.current?.abort();
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const hentikanKamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setKameraAktif(false);
  };

  const mulaiKamera = async () => {
    setGalatKamera(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setGalatKamera("Browser ini tidak mendukung akses kamera.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setKameraAktif(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      setGalatKamera("Izin kamera ditolak atau perangkat kamera tidak ditemukan.");
    }
  };

  const jalankanDeteksi = async (blob: Blob) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSibuk(true);
    setGalat(null);
    setPenjelasanAI(null);

    try {
      const data = await deteksiGambar(blob, controller.signal);
      setPrediksi(data);
      setIdDipilih(data.detections[0]?.id ?? null);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setGalat(err instanceof Error ? err.message : "Gagal memproses gambar.");
    } finally {
      if (abortRef.current === controller) {
        setSibuk(false);
      }
    }
  };

  const muatFotoContoh = async (idContoh: string, urlContoh: string) => {
    contohAbortRef.current?.abort();
    const controllerContoh = new AbortController();
    contohAbortRef.current = controllerContoh;

    hentikanKamera();
    setModeInput("unggah");
    setIdContohAktif(idContoh);
    setSibuk(true);
    setGalat(null);

    try {
      const res = await fetch(urlContoh, { signal: controllerContoh.signal });
      if (!res.ok) {
        throw new Error(`Gagal memuat foto contoh (${res.status}).`);
      }
      const blob = await res.blob();
      await jalankanDeteksi(blob);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setSibuk(false);
      setGalat(err instanceof Error ? err.message : "Gagal memuat foto contoh.");
    }
  };

  const tanganiBerkas = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setGalat("Pilih file gambar (JPG, PNG, atau WEBP).");
      return;
    }
    setIdContohAktif(null);
    void jalankanDeteksi(file);
  };

  const tangkapDariKamera = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (blob) {
          setIdContohAktif(null);
          void jalankanDeteksi(blob);
        }
      },
      "image/jpeg",
      0.92,
    );
  };

  const tanganiPenjelasanAI = async () => {
    if (!prediksi?.inspection_id) return;
    setSibukAI(true);
    try {
      const hasil = await mintaPenjelasanAI(prediksi);
      setPenjelasanAI(hasil);
    } catch (err) {
      setGalat(err instanceof Error ? err.message : "Gagal meminta penjelasan AI.");
    } finally {
      setSibukAI(false);
    }
  };

  const semuaDeteksi = prediksi?.detections ?? [];
  const deteksiTampil = saringDeteksi(semuaDeteksi, modeTampilan);
  const ringkasan = ringkasPanen(semuaDeteksi);
  const deteksiAktif: HasilDeteksi | null =
    deteksiTampil.find((item) => item.id === idDipilih) ??
    deteksiTampil[0] ??
    null;

  const gambarTampil = prediksi
    ? varianGambar === "terkoreksi"
      ? prediksi.enhanced_image ?? prediksi.original_image
      : prediksi.original_image ?? prediksi.enhanced_image
    : null;

  return (
    <section className="studio" id="studio">
      <div className="studio__wadah">
        <div className="studio__kepala">
          <div>
            <span className="label-bagian">04 / STUDIO INSPEKSI KOPIVISION</span>
            <h2>UJI FOTO RANTING KOPI SECARA LANGSUNG.</h2>
          </div>
          <span className="lencana-kode">YOLOV8S · 640PX · LOKAL</span>
        </div>

        <div className="daftar-contoh" role="group" aria-label="Coba foto contoh ceri kopi">
          <span className="daftar-contoh__label">COBA FOTO CONTOH:</span>
          {FOTO_CONTOH.map((contoh) => (
            <button
              key={contoh.id}
              type="button"
              className={`tombol-contoh ${idContohAktif === contoh.id ? "tombol-contoh--aktif" : ""}`}
              disabled={sibuk}
              onClick={() => void muatFotoContoh(contoh.id, contoh.url)}
            >
              <img src={contoh.url} alt="" aria-hidden="true" />
              <span>{contoh.label}</span>
              <small>{contoh.hint}</small>
            </button>
          ))}
        </div>

        <div className="bilah-alat">
          <div className="pilihan-grup" role="tablist" aria-label="Sumber gambar">
            <button
              type="button"
              role="tab"
              aria-selected={modeInput === "unggah"}
              className={modeInput === "unggah" ? "aktif" : ""}
              onClick={() => {
                hentikanKamera();
                setModeInput("unggah");
              }}
            >
              Unggah Foto
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modeInput === "kamera"}
              className={modeInput === "kamera" ? "aktif" : ""}
              onClick={() => {
                setModeInput("kamera");
                void mulaiKamera();
              }}
            >
              Kamera Live
            </button>
          </div>

          <div className="pilihan-grup" role="group" aria-label="Mode tampilan deteksi">
            <button
              type="button"
              className={modeTampilan === "semua" ? "aktif" : ""}
              onClick={() => setModeTampilan("semua")}
            >
              Semua Kelas (5)
            </button>
            <button
              type="button"
              className={modeTampilan === "panen" ? "aktif" : ""}
              onClick={() => setModeTampilan("panen")}
            >
              Mode Panen
            </button>
          </div>
        </div>

        {modeInput === "unggah" ? (
          <div
            className={`area-unggah ${sedangSeret ? "area-unggah--aktif" : ""}`}
            onDragOver={(event) => {
              event.preventDefault();
              setSedangSeret(true);
            }}
            onDragLeave={() => setSedangSeret(false)}
            onDrop={(event) => {
              event.preventDefault();
              setSedangSeret(false);
              tanganiBerkas(event.dataTransfer.files);
            }}
          >
            <input
              ref={inputBerkasRef}
              id="unggah-gambar"
              aria-label="Unggah gambar"
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => tanganiBerkas(event.target.files)}
            />
            <p>
              Seret foto dompolan kopi ke sini (JPG, PNG, atau WEBP maks. 10 MB) atau pilih foto contoh di atas.
            </p>
            <button
              type="button"
              className="area-unggah__tombol"
              disabled={sibuk}
              onClick={() => inputBerkasRef.current?.click()}
            >
              {sibuk ? "Menganalisis..." : "Pilih Foto dari Perangkat"}
            </button>
          </div>
        ) : (
          <div className="kotak-kamera">
            {kameraAktif ? (
              <video ref={videoRef} autoPlay playsInline muted />
            ) : (
              <div className="kanvas-kosong">
                <p>{galatKamera ?? "Kamera siap diaktifkan."}</p>
              </div>
            )}
            <div className="kotak-kamera__kontrol">
              {!kameraAktif ? (
                <button
                  type="button"
                  className="tombol tombol--oranye tombol--kecil"
                  onClick={() => void mulaiKamera()}
                >
                  Aktifkan Kamera
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="tombol tombol--oranye tombol--kecil"
                    disabled={sibuk}
                    onClick={tangkapDariKamera}
                  >
                    {sibuk ? "Menganalisis..." : "Jepret & Deteksi"}
                  </button>
                  <button
                    type="button"
                    className="tombol tombol--garis-gelap tombol--kecil"
                    onClick={hentikanKamera}
                  >
                    Hentikan Kamera
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {galat && (
          <div className="spanduk-status spanduk-status--galat" role="alert">
            {galat}
          </div>
        )}

        <div className="kisi-studio">
          <div className="panel-studio">
            <div className="kepala-panel">
              <span>KANVAS DETEKSI · {modeTampilan === "panen" ? "MODE PANEN" : "SEMUA KELAS"}</span>
              {prediksi && (
                <div className="sakelar-gambar">
                  <button
                    type="button"
                    className={varianGambar === "terkoreksi" ? "aktif" : ""}
                    onClick={() => setVarianGambar("terkoreksi")}
                  >
                    Cahaya Terkoreksi
                  </button>
                  <button
                    type="button"
                    className={varianGambar === "asli" ? "aktif" : ""}
                    onClick={() => setVarianGambar("asli")}
                  >
                    Foto Asli
                  </button>
                </div>
              )}
            </div>

            <KanvasDeteksi
              urlGambar={gambarTampil}
              deteksi={deteksiTampil}
              modeTampilan={modeTampilan}
              idDipilih={deteksiAktif?.id ?? null}
              saatPilihDeteksi={(id) => setIdDipilih(id)}
            />

            {prediksi && (
              <p className="catatan-panel">
                {prediksi.message}{" "}
                {modeTampilan === "panen" && ringkasan.biarkan > 0
                  ? `(${ringkasan.biarkan} ceri mentah/setengah matang disembunyikan pada Mode Panen.)`
                  : ""}
              </p>
            )}
          </div>

          <aside className="panel-studio panel-studio--samping">
            <div className="kepala-panel">
              <span>RINGKASAN KEPUTUSAN PANEN</span>
              <span className="lencana-kode">{ringkasan.total} CERI</span>
            </div>

            <div className="ringkasan-panen">
              <div className="kartu-panen kartu-panen--petik">
                <span>PETIK</span>
                <strong>{ringkasan.petikSekarang}</strong>
                <small>Ripe</small>
              </div>
              <div className="kartu-panen kartu-panen--biarkan">
                <span>BIARKAN</span>
                <strong>{ringkasan.biarkan}</strong>
                <small>Semi + Unripe</small>
              </div>
              <div className="kartu-panen kartu-panen--buang">
                <span>BUANG</span>
                <strong>{ringkasan.buang}</strong>
                <small>Over + Diseased</small>
              </div>
            </div>

            {deteksiAktif ? (
              <div className="detail-deteksi">
                <div className="kartu-objek__kepala">
                  <div>
                    <span className="lencana-kode">OBJ #{deteksiAktif.id}</span>
                    <h3>{ambilInfoFase(deteksiAktif.class_name).labelId}</h3>
                  </div>
                  <span
                    className="pil-aksi"
                    style={{
                      borderColor: ambilInfoFase(deteksiAktif.class_name).warna,
                      color: ambilInfoFase(deteksiAktif.class_name).warna,
                    }}
                  >
                    {ambilInfoFase(deteksiAktif.class_name).labelAksi}
                  </span>
                </div>

                <div className="kartu-objek__isi">
                  {deteksiAktif.crop_image && (
                    <img
                      className="potongan-objek"
                      src={deteksiAktif.crop_image}
                      alt={`Potongan ${deteksiAktif.fruit}`}
                    />
                  )}
                  <div className="meta-objek">
                    <p>
                      Keyakinan model:{" "}
                      <strong>{(deteksiAktif.confidence * 100).toFixed(1)}%</strong>
                    </p>
                    <p>
                      Status tinjau:{" "}
                      <strong>
                        {deteksiAktif.review_status === "accepted" ? "Lolos" : "Perlu Tinjau"}
                      </strong>
                    </p>
                    {deteksiAktif.warnings.length > 0 && (
                      <p className="teks-peringatan">
                        Catatan: {deteksiAktif.warnings.join(", ")}
                      </p>
                    )}
                  </div>
                </div>

                {deteksiAktif.color_indicator && (
                  <div className="batang-hsv">
                    <span className="batang-hsv__label">PROPORSI WARNA HSV</span>
                    <div className="batang-hsv__jalur">
                      <span
                        style={{
                          width: `${deteksiAktif.color_indicator.hue_segments.merah ?? 0}%`,
                          background: "#DC2626",
                        }}
                        title={`Merah ${deteksiAktif.color_indicator.hue_segments.merah ?? 0}%`}
                      />
                      <span
                        style={{
                          width: `${deteksiAktif.color_indicator.hue_segments.kuning ?? 0}%`,
                          background: "#EAB308",
                        }}
                        title={`Kuning ${deteksiAktif.color_indicator.hue_segments.kuning ?? 0}%`}
                      />
                      <span
                        style={{
                          width: `${deteksiAktif.color_indicator.hue_segments.hijau ?? 0}%`,
                          background: "#22C55E",
                        }}
                        title={`Hijau ${deteksiAktif.color_indicator.hue_segments.hijau ?? 0}%`}
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="detail-deteksi">
                <p>Belum ada objek dipilih. Pilih foto contoh atau unggah foto ranting kopi untuk melihat detail per buah.</p>
              </div>
            )}

            {deteksiTampil.length > 0 && (
              <div className="daftar-deteksi" aria-label="Daftar objek terdeteksi">
                {deteksiTampil.map((item) => {
                  const info = ambilInfoFase(item.class_name);
                  const dipilih = deteksiAktif?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`daftar-deteksi__item ${dipilih ? "daftar-deteksi__item--dipilih" : ""}`}
                      onClick={() => setIdDipilih(item.id)}
                    >
                      <span className="baris-deteksi__kiri">
                        <span className="titik-warna" style={{ backgroundColor: info.warna }} />
                        <span>{info.labelId}</span>
                      </span>
                      <span className="baris-deteksi__kanan">
                        <small>{info.labelAksi}</small>
                        <strong>{(item.confidence * 100).toFixed(0)}%</strong>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {prediksi?.quality && (
              <div className="strip-kualitas">
                <span>CAHAYA {Math.round(prediksi.quality.brightness)}/255</span>
                <span>BLUR {Math.round(prediksi.quality.blur_score)}</span>
                <span>
                  {prediksi.quality.width}×{prediksi.quality.height}px
                </span>
              </div>
            )}

            {prediksi?.inspection_id && (
              <div className="kotak-penjelasan-ai">
                <button
                  type="button"
                  className="tombol tombol--garis-gelap tombol--kecil"
                  style={{ width: "100%" }}
                  disabled={sibukAI}
                  onClick={() => void tanganiPenjelasanAI()}
                >
                  {sibukAI ? "Menghubungi Asisten..." : "Minta Ringkasan Catatan AI"}
                </button>
                {penjelasanAI && (
                  <p>{penjelasanAI.summary || penjelasanAI.detail}</p>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
