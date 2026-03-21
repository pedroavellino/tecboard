export function Label ({ children, htmlFor }) {
  return (
    <label hitmlFor={htmlFor}>
      {children}
    </label>
  )
}
