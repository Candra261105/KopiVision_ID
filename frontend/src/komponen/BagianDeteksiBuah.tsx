import { aset } from "../aset";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  WARNA_KELAS,
  ambilLabelSingkat,
  deteksiGambar,
} from "../api";
import { hitungRingkasanKelas } from "../lib/bantuDeteksi";
import type {
  JenisTampilanCitra,
  KodeKelasKematangan,
  MetodeDenoise,
  ResponsDeteksi,
  RuangWarna,
} from "../tipe";
import { IkonKamera, IkonUnggah } from "./IkonVektor";
import { KanvasSegmentasi } from "./KanvasSegmentasi";

const DAFTAR_RUANG_WARNA: RuangWarna[] = ["RGB", "HSV", "CIELAB"];

const DAFTAR_TAMPILAN: { kunci: JenisTampilanCitra; label: string }[] = [
  { kunci: "citra_perbaikan", label: "Hasil Perbaikan" },
  { kunci: "citra_asli", label: "Gambar Asli" },
  { kunci: "citra_grayscale", label: "Grayscale" },
];

const DAFTAR_DENOISE: { nilai: MetodeDenoise; label: string }[] = [
  { nilai: "median", label: "Median" },
  { nilai: "gaussian", label: "Gaussian" },
  { nilai: "none", label: "Tanpa Denoise" },
];

const URUTAN_KELAS: KodeKelasKematangan[] = [
  "unripe",
  "semi_ripe",
  "ripe",
  "overripe",
  "dry",
];

export const PESAN_KAMERA_GAGAL =
  "Kamera tidak dapat dibuka. Izinkan akses kamera atau pilih foto dari perangkat Anda.";

export function pesanKameraFallback(tersedia: boolean): string | null {
  return tersedia ? null : PESAN_KAMERA_GAGAL;
}

export function BagianDeteksiBuah() {
  const inputFileRef = useRef<HTMLInputElement | null>(null);
  const inputKameraRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mountedRef = useRef(false);
  const permintaanKameraRef = useRef(0);
  const sedangBukaKameraRef = useRef(false);

  const [sedangProses, setSedangProses] = useState(false);
  const [pesanGalat, setPesanGalat] = useState<string | null>(null);
  const [kameraAktif, setKameraAktif] = useState(false);
  const [fallbackKameraTampil, setFallbackKameraTampil] = useState(false);
  const [metodeDenoise, setMetodeDenoise] = useState<MetodeDenoise>("median");
  const [tampilanCitra, setTampilanCitra] = useState<JenisTampilanCitra>("citra_perbaikan");
  const [ruangWarna, setRuangWarna] = useState<RuangWarna>("RGB");
  const [hasilDeteksi, setHasilDeteksi] = useState<ResponsDeteksi | null>(null);
  const [idObjekTerpilih, setIdObjekTerpilih] = useState<number | null>(null);
  const [labelSumber, setLabelSumber] = useState<string>("");

  function hentikanStream(stream: MediaStream | null) {
    stream?.getTracks().forEach((track) => track.stop());
  }

  const hentikanKamera = () => {
    permintaanKameraRef.current += 1;
    sedangBukaKameraRef.current = false;
    hentikanStream(streamRef.current);
    streamRef.current = null;
    setKameraAktif(false);
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      permintaanKameraRef.current += 1;
      sedangBukaKameraRef.current = false;
      hentikanStream(streamRef.current);
      streamRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (kameraAktif && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [kameraAktif]);

  async function jalankanDeteksiBerkas(berkas: File) {
    setSedangProses(true);
    setPesanGalat(null);
    try {
      const hasil = await deteksiGambar(berkas, metodeDenoise, berkas.name);
      setHasilDeteksi(hasil);
      setTampilanCitra("citra_perbaikan");
      setIdObjekTerpilih(hasil.daftar_objek[0]?.id ?? null);
      setLabelSumber(berkas.name);
      hentikanKamera();
    } catch (err) {
      setPesanGalat(err instanceof Error ? err.message : "Deteksi gambar gagal dijalankan.");
    } finally {
      setSedangProses(false);
    }
  }

  async function tanganiBukaKamera() {
    if (sedangBukaKameraRef.current) return;

    setPesanGalat(null);
    setFallbackKameraTampil(false);
    if (!navigator.mediaDevices?.getUserMedia) {
      setPesanGalat(pesanKameraFallback(false));
      setFallbackKameraTampil(true);
      return;
    }

    sedangBukaKameraRef.current = true;
    const nomorPermintaan = ++permintaanKameraRef.current;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      if (!mountedRef.current || nomorPermintaan !== permintaanKameraRef.current) {
        hentikanStream(stream);
        return;
      }

      hentikanStream(streamRef.current);
      streamRef.current = stream;
      setKameraAktif(true);
      setFallbackKameraTampil(false);
    } catch {
      if (!mountedRef.current || nomorPermintaan !== permintaanKameraRef.current) return;
      setPesanGalat(PESAN_KAMERA_GAGAL);
      setFallbackKameraTampil(true);
    } finally {
      sedangBukaKameraRef.current = false;
    }
  }

  function tanganiAmbilFotoKamera() {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      setPesanGalat("Aliran kamera belum siap untuk diambil.");
      return;
    }

    const kanvas = document.createElement("canvas");
    kanvas.width = video.videoWidth;
    kanvas.height = video.videoHeight;
    const konteks = kanvas.getContext("2d");
    if (!konteks) {
      setPesanGalat("Gagal menyiapkan bingkai kamera.");
      return;
    }

    konteks.drawImage(video, 0, 0, kanvas.width, kanvas.height);
    kanvas.toBlob(
      (blob) => {
        if (!blob) {
          setPesanGalat("Gagal mengambil gambar dari kamera.");
          return;
        }
        const berkas = new File([blob], "kamera-kopi.jpg", { type: "image/jpeg" });
        void jalankanDeteksiBerkas(berkas);
      },
      "image/jpeg",
      0.92,
    );
  }

  function aturUlangDeteksi() {
    setHasilDeteksi(null);
    setIdObjekTerpilih(null);
    setPesanGalat(null);
    setLabelSumber("");
  }

  const objekTerpilih = useMemo(() => {
    if (!hasilDeteksi || hasilDeteksi.daftar_objek.length === 0) return null;
    return (
      hasilDeteksi.daftar_objek.find((item) => item.id === idObjekTerpilih) ??
      hasilDeteksi.daftar_objek[0]
    );
  }, [hasilDeteksi, idObjekTerpilih]);

  const ringkasanKelas = useMemo(() => {
    if (!hasilDeteksi) return null;
    return hitungRingkasanKelas(hasilDeteksi.daftar_objek, ruangWarna);
  }, [hasilDeteksi, ruangWarna]);

  const daftarSemuaObjek = hasilDeteksi?.daftar_objek ?? [];
  const tengahDaftar = Math.ceil(daftarSemuaObjek.length / 2);
  const kelompokObjek =
    daftarSemuaObjek.length > 0
      ? [
          daftarSemuaObjek.slice(0, tengahDaftar),
          daftarSemuaObjek.slice(tengahDaftar),
        ].filter((bagian) => bagian.length > 0)
      : [];

  return (
    <section id="deteksi" className="seksi-deteksi" aria-labelledby="judul-deteksi-buah">
      <div className="wadah-konten">
        <input
          ref={inputFileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => {
            const berkas = event.target.files?.[0];
            event.target.value = "";
            if (berkas) void jalankanDeteksiBerkas(berkas);
          }}
        />
        <input
          ref={inputKameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={(event) => {
            const berkas = event.target.files?.[0];
            event.target.value = "";
            if (berkas) void jalankanDeteksiBerkas(berkas);
          }}
        />

        {!hasilDeteksi ? (
          <div className="kisi-deteksi-awal" aria-busy={sedangProses}>
            <h2 id="judul-deteksi-buah" className="studio-label">Foto Anda, pembacaan per buah.</h2>
            <div className="studio-kontrol">
              <div className="baris-tombol-deteksi">
                {kameraAktif ? (
                  <>
                    <button
                      type="button"
                      className="tombol-aksi-limau"
                      disabled={sedangProses}
                      onClick={tanganiAmbilFotoKamera}
                    >
                      <IkonKamera />
                      <span>{sedangProses ? "Memproses..." : "Ambil Foto"}</span>
                    </button>
                    <button
                      type="button"
                      className="tombol-aksi-hijau"
                      disabled={sedangProses}
                      onClick={hentikanKamera}
                    >
                      <span>Tutup Kamera</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="tombol-aksi-limau"
                      disabled={sedangProses}
                      onClick={() => inputFileRef.current?.click()}
                    >
                      <IkonUnggah />
                      <span>{sedangProses ? "Memproses..." : "Upload Foto"}</span>
                    </button>
                    <button
                      type="button"
                      className="tombol-aksi-hijau"
                      disabled={sedangProses}
                      onClick={() => void tanganiBukaKamera()}
                    >
                      <IkonKamera />
                      <span>Buka Kamera</span>
                    </button>
                  </>
                )}
              </div>

              <div className="panel-opsi-deteksi">
                <div className="kelompok-pil-kecil" role="group" aria-label="Metode denoise">
                  <span className="label-kecil-deteksi">Denoise:</span>
                  {DAFTAR_DENOISE.map((opsi) => (
                    <button
                      key={opsi.nilai}
                      type="button"
                      aria-pressed={metodeDenoise === opsi.nilai}
                      className={`pil-opsi-kecil${metodeDenoise === opsi.nilai ? " aktif" : ""}`}
                      disabled={sedangProses}
                      onClick={() => setMetodeDenoise(opsi.nilai)}
                    >
                      {opsi.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {!kameraAktif ? (
              <div
                className="studio-unggah"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  const berkas = event.dataTransfer.files[0];
                  if (berkas && !sedangProses) void jalankanDeteksiBerkas(berkas);
                }}
              >
                <p>Seret foto dompolan kopi ke sini, atau pilih foto dari perangkat Anda.</p>
                <button type="button" className="tombol-unggah-studio" disabled={sedangProses} onClick={() => inputFileRef.current?.click()}>
                  {sedangProses ? "Memproses foto..." : "Pilih foto dari perangkat"}
                </button>
              </div>
            ) : null}
            <div className="studio-awal">
              <div className="studio-kanvas">
                <span className="studio-label">KANVAS DETEKSI · KONTUR BUAH</span>
                {kameraAktif ? (
                  <video ref={videoRef} autoPlay playsInline muted className="video-kamera-langsung" />
                ) : (
                  <div className="studio-kanvas-kosong">
                    <img src={aset("/media/beans/bean-3.webp")} alt="" aria-hidden="true" width="58" height="76" />
                    <p>{sedangProses ? "Foto sedang diproses. Tunggu hasil pemetaan buah." : "Belum ada foto di kanvas inspeksi."}</p>
                    <small>Unggah foto ranting kopi atau gunakan kamera perangkat.</small>
                  </div>
                )}
              </div>
              <aside className="studio-petunjuk" aria-label="Petunjuk membaca hasil">
                <span className="studio-label">HASIL YANG BISA DITELUSURI</span>
                <p>Pilih foto untuk melihat kontur, fase kematangan, dan hasil pembacaan warna pada tiap buah.</p>
                <ol>
                  <li>Pilih metode denoise sebelum mengunggah.</li>
                  <li>Bandingkan hasil RGB, HSV, dan CIELAB.</li>
                  <li>Klik poligon atau baris tabel untuk memilih buah.</li>
                </ol>
              </aside>
            </div>
            <p className="catatan-fallback-kamera">
                Jika kamera tidak tersedia, Anda tetap dapat memilih foto dari perangkat.
              </p>

              {pesanGalat ? (
                <>
                  <div className="kotak-galat-deteksi" role="alert">
                    {pesanGalat}
                  </div>
                  {fallbackKameraTampil ? (
                    <div className="baris-tombol-deteksi">
                      <button
                        type="button"
                        className="tombol-aksi-hijau"
                        onClick={() => inputKameraRef.current?.click()}
                      >
                        Gunakan Kamera Perangkat
                      </button>
                      <button
                        type="button"
                        className="tombol-aksi-hijau"
                        onClick={() => inputFileRef.current?.click()}
                      >
                        Pilih Foto dari Perangkat
                      </button>
                    </div>
                  ) : null}
                </>
              ) : null}
          </div>
        ) : (
          <div className="wadah-hasil-deteksi">
            <div className="kepala-hasil-deteksi">
              <div>
                <h2 id="judul-deteksi-buah" className="judul-seksi-kiri" style={{ marginBottom: "4px" }}>
                  Hasil Deteksi Buah Kopi
                </h2>
                <p style={{ margin: 0, color: "var(--warna-muted)", fontWeight: 600 }}>
                  Sumber: {labelSumber || "Unggahan pengguna"} · {hasilDeteksi.daftar_objek.length} buah kopi terdeteksi
                </p>
              </div>

              <button
                type="button"
                className="tombol-pil-hijau"
                onClick={aturUlangDeteksi}
              >
                Deteksi Foto Lain
              </button>
            </div>

            <div className="bilah-diagnosis">
              <div className="kartu-diagnosis">
                <span className="label-diagnosis">Kecerahan</span>
                <span className="nilai-diagnosis">{hasilDeteksi.diagnosis.kecerahan.toFixed(1)}</span>
              </div>
              <div className="kartu-diagnosis">
                <span className="label-diagnosis">Kontras</span>
                <span className="nilai-diagnosis">{hasilDeteksi.diagnosis.kontras.toFixed(1)}</span>
              </div>
              <div className="kartu-diagnosis">
                <span className="label-diagnosis">Ketajaman</span>
                <span className="nilai-diagnosis">{hasilDeteksi.diagnosis.ketajaman.toFixed(1)}</span>
              </div>
              <div className="kartu-diagnosis">
                <span className="label-diagnosis">Perbaikan Grayscale</span>
                <span className="nilai-diagnosis-teks">{hasilDeteksi.diagnosis.status}</span>
              </div>
            </div>

            <div className="baris-kontrol-kanvas">
              <div className="kelompok-pil-kecil" role="group" aria-label="Pilih tampilan citra">
                <span className="label-kecil-deteksi">Tampilan:</span>
                {DAFTAR_TAMPILAN.map((item) => (
                  <button
                    key={item.kunci}
                    type="button"
                    aria-pressed={tampilanCitra === item.kunci}
                    className={`pil-opsi-kecil${tampilanCitra === item.kunci ? " aktif" : ""}`}
                    onClick={() => setTampilanCitra(item.kunci)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="kelompok-pil-kecil" role="group" aria-label="Metode ruang warna">
                <span className="label-kecil-deteksi">Ruang Warna:</span>
                {DAFTAR_RUANG_WARNA.map((ruang) => (
                  <button
                    key={ruang}
                    type="button"
                    aria-pressed={ruangWarna === ruang}
                    className={`pil-opsi-kecil${ruangWarna === ruang ? " aktif" : ""}`}
                    onClick={() => setRuangWarna(ruang)}
                  >
                    {ruang}
                  </button>
                ))}
              </div>
            </div>

            <div className="kisi-kerja-deteksi">
              <div className="bingkai-kanvas-deteksi">
                <KanvasSegmentasi
                  gambarSrc={hasilDeteksi[tampilanCitra]}
                  daftarObjek={hasilDeteksi.daftar_objek}
                  ruangWarna={ruangWarna}
                  idTerpilih={objekTerpilih?.id ?? null}
                  saatPilihObjek={setIdObjekTerpilih}
                />
              </div>

              <div className="panel-inspeksi-kanan">
                {objekTerpilih ? (
                  <>
                    <div className="kartu-inspeksi-objek">
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "12px",
                          marginBottom: "8px",
                        }}
                      >
                        <h3 style={{ margin: 0, color: "var(--aksen-inspeksi, var(--warna-hijau-tua))" }}>
                          Buah #{objekTerpilih.id} · {objekTerpilih.objek}
                        </h3>
                        <span
                          className="lencana-kelas"
                          style={{
                            backgroundColor:
                              WARNA_KELAS[objekTerpilih.hasil_deteksi[ruangWarna].kelas_kode],
                          }}
                        >
                          {objekTerpilih.hasil_deteksi[ruangWarna].kategori_akhir}
                        </span>
                      </div>

                      <p style={{ margin: "0 0 6px", fontSize: "0.9rem" }}>
                        <strong>Confidence:</strong> {objekTerpilih.confidence_pct}% ·{" "}
                        <strong>Verifikasi:</strong> {objekTerpilih.verifikasi_pengguna}
                      </p>
                      <p style={{ margin: "0 0 12px", fontSize: "0.9rem" }}>
                        <strong>Kondisi:</strong> {objekTerpilih.keterangan_objek.join(", ")}
                      </p>

                      <table className="tabel-perbandingan-warna">
                        <thead>
                          <tr>
                            <th>Metode</th>
                            <th>Kategori Akhir</th>
                          </tr>
                        </thead>
                        <tbody>
                          {DAFTAR_RUANG_WARNA.map((ruang) => {
                            const entri = objekTerpilih.hasil_deteksi[ruang];
                            return (
                              <tr key={ruang}>
                                <td>
                                  <strong>{ruang}</strong>
                                </td>
                                <td>
                                  <span
                                    className="lencana-kelas"
                                    style={{ backgroundColor: WARNA_KELAS[entri.kelas_kode] }}
                                  >
                                    {ambilLabelSingkat(entri.kelas_kode)}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      <span className="studio-label label-komposisi-objek">
                        Komposisi piksel buah #{objekTerpilih.id} · {ruangWarna}
                      </span>
                      <ul className="daftar-komposisi-objek">
                        {URUTAN_KELAS.map((kode) => {
                          const persen =
                            objekTerpilih.hasil_deteksi[ruangWarna].persentase[kode];
                          return (
                            <li key={kode}>
                              <span
                                className="titik-sebaran"
                                style={{ backgroundColor: WARNA_KELAS[kode] }}
                                aria-hidden="true"
                              />
                              <span className="label-sebaran">{ambilLabelSingkat(kode)}</span>
                              <span className="bar-sebaran" aria-hidden="true">
                                <span
                                  style={{
                                    width: `${Math.min(100, persen)}%`,
                                    backgroundColor: WARNA_KELAS[kode],
                                  }}
                                />
                              </span>
                              <span className="angka-sebaran">{persen}%</span>
                            </li>
                          );
                        })}
                      </ul>
                      <p className="catatan-inspeksi">
                        Klik poligon di kanvas atau baris daftar di bawah untuk mengganti buah.
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="kartu-inspeksi-objek">
                    <h3 style={{ margin: "0 0 8px", color: "var(--aksen-inspeksi, var(--warna-hijau-tua))" }}>
                      Tidak Ada Buah Terdeteksi
                    </h3>
                    <p style={{ margin: 0 }}>
                      Model YOLO26n-seg tidak menemukan buah kopi pada ambang confidence 0.45. Coba foto yang lebih dekat dan terang.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {ringkasanKelas && hasilDeteksi.daftar_objek.length > 0 ? (
              <div className="kartu-sebaran-fase">
                <div className="kepala-sebaran-fase">
                  <span className="studio-label">Sebaran fase · {ruangWarna}</span>
                  <span className="jumlah-sebaran-fase">
                    {hasilDeteksi.daftar_objek.length} buah
                  </span>
                </div>
                <ul className="daftar-sebaran-fase">
                  {URUTAN_KELAS.map((kode) => {
                    const jumlah = ringkasanKelas[kode];
                    const persen = Math.round(
                      (jumlah / hasilDeteksi.daftar_objek.length) * 100,
                    );
                    return (
                      <li key={kode}>
                        <span
                          className="titik-sebaran"
                          style={{ backgroundColor: WARNA_KELAS[kode] }}
                          aria-hidden="true"
                        />
                        <span className="label-sebaran">{ambilLabelSingkat(kode)}</span>
                        <span className="bar-sebaran" aria-hidden="true">
                          <span
                            style={{
                              width: `${persen}%`,
                              backgroundColor: WARNA_KELAS[kode],
                            }}
                          />
                        </span>
                        <span className="angka-sebaran">{jumlah}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className="catatan-sebaran-fase">
                  Dihitung dari kelas akhir tiap buah pada ruang {ruangWarna}. Ganti ruang warna
                  di atas untuk membandingkan.
                </p>
              </div>
            ) : null}

            {objekTerpilih && hasilDeteksi.daftar_objek.length > 0 ? (
              <div className="kartu-daftar-objek">
                <div className="kepala-daftar-objek">
                  <span className="studio-label">Daftar objek terdeteksi</span>
                  <span className="jumlah-daftar-objek">
                    {hasilDeteksi.daftar_objek.length} buah · klik baris untuk memilih
                  </span>
                </div>
                <div className="kisi-daftar-objek">
                  {kelompokObjek.map((kelompok, urutan) => (
                    <table className="tabel-daftar-objek" key={urutan}>
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Conf</th>
                          <th>{ruangWarna}</th>
                          <th>Kondisi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {kelompok.map((objek) => {
                          const terpilih = objek.id === objekTerpilih.id;
                          const entri = objek.hasil_deteksi[ruangWarna];
                          return (
                            <tr
                              key={objek.id}
                              className={`baris-objek-klik${terpilih ? " terpilih" : ""}`}
                              tabIndex={0}
                              role="button"
                              aria-label={`Pilih buah nomor ${objek.id}`}
                              onClick={() => setIdObjekTerpilih(objek.id)}
                              onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                  event.preventDefault();
                                  setIdObjekTerpilih(objek.id);
                                }
                              }}
                            >
                              <td>
                                <strong>#{objek.id}</strong>
                              </td>
                              <td style={{ fontFamily: "var(--font-mono)" }}>
                                {objek.confidence_pct}%
                              </td>
                              <td>
                                <span
                                  className="lencana-kelas"
                                  style={{ backgroundColor: WARNA_KELAS[entri.kelas_kode] }}
                                >
                                  {ambilLabelSingkat(entri.kelas_kode)}
                                </span>
                              </td>
                              <td>{objek.keterangan_objek[0]}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>

      <div className="pita-bawah-deteksi" aria-hidden="true" />
    </section>
  );
}
