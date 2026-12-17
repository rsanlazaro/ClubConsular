import React from 'react'

/** Etiqueta + control + mensaje de error, con el estilo del formulario. */
const Field = ({ id, label, required, error, full, children }) => (
  <div className={full ? 'full' : undefined}>
    <label htmlFor={id}>
      {label} {required && <i>*</i>}
    </label>
    {children}
    <div className="err">{error || ''}</div>
  </div>
)

export default Field
