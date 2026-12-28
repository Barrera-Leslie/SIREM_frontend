function FiltroSelect({ value, onChange, placeholder, options, ancho = 'w-44' }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`h-10 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 ${ancho}`}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  )
}

export default FiltroSelect