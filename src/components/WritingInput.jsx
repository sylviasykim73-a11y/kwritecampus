export default function WritingInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
  maxLength = 300,
}) {
  const Tag = multiline ? 'textarea' : 'input'

  return (
    <div className="writing-field">
      {label && <label htmlFor={id}>{label}</label>}
      <Tag
        id={id}
        className="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={multiline ? 6 : undefined}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
      />
    </div>
  )
}
