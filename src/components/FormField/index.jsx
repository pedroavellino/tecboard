//Destructuring de props --> mais limpo e mais legível
export function FormField({ children }) {
  return (
    <fieldset>
      {children}
    </fieldset>
  )
}
