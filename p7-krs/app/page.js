"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

const API = "http://localhost:8000";

export default function Beranda() {
  const [daftar, setDaftar] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [gagal, setGagal] = useState("");
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState("");
  const [pesan, setPesan] = useState("");
  const [galat, setGalat] = useState("");

  async function ambil() {
    try {
      const r = await fetch(`${API}/matkul`);
      if (!r.ok) throw new Error("HTTP " + r.status);
      setDaftar(await r.json());
      setGagal("");
    } catch (e) {
      setGagal("Gagal mengambil data dari API: " + e.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    ambil();
  }, []);

  async function tambah(e) {
    e.preventDefault();
    setPesan("");
    setGalat("");
    const r = await fetch(`${API}/matkul`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kode, nama, sks: Number(sks) }),
    });
    const data = await r.json().catch(() => null);
    if (r.status === 201) {
      setPesan("Matkul berhasil ditambahkan.");
      setKode("");
      setNama("");
      setSks("");
      ambil();
    } else if (r.status === 422 && data && Array.isArray(data.detail)) {
      setGalat(data.detail[0].msg);
    } else if (data && data.detail) {
      setGalat(String(data.detail));
    } else {
      setGalat("Terjadi kesalahan (HTTP " + r.status + ")");
    }
  }

  return (
    <main>
      <h1>Mata kuliah</h1>

      {memuat && <p>Memuat data...</p>}
      {gagal && <p role="alert">{gagal}</p>}
      {daftar.map((m) => (
        <KartuMatkul key={m.kode} kode={m.kode} nama={m.nama} sks={m.sks} />
      ))}

      <h2>Tambah mata kuliah</h2>
      <form onSubmit={tambah}>
        <p>
          <label>
            Kode{" "}
            <input
              value={kode}
              onChange={(e) => setKode(e.target.value)}
              placeholder="IF25-21050"
            />
          </label>
        </p>
        <p>
          <label>
            Nama{" "}
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Nama mata kuliah"
            />
          </label>
        </p>
        <p>
          <label>
            SKS{" "}
            <input
              value={sks}
              onChange={(e) => setSks(e.target.value)}
              placeholder="3"
              inputMode="numeric"
            />
          </label>
        </p>
        {galat && <p role="alert">{galat}</p>}
        {pesan && <p>{pesan}</p>}
        <button type="submit">Tambah</button>
      </form>
    </main>
  );
}
