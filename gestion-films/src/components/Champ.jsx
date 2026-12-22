function Champ({ label, ...autres }) {
  return (
    <label className="block">
      <span className="mb-1 block font-medium">{label}</span>
      <input
        className="w-full rounded border border-slate-400 bg-white px-3 py-2"
        {...autres}
      />
    </label>
  )
}

export default Champ
