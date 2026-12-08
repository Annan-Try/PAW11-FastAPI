export default function KartuMatkul({ kode, nama, sks }) {
  return (
    <article
      style={{
        border: "1px solid var(--utama)",
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
      }}
    >
      <strong>{kode}</strong> — {nama} ({sks} SKS)
    </article>
  );
}
