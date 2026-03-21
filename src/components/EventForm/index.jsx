import "./styles.css";
import { FormTitle } from "../FormTitle";
import { FormField } from "../FormField";
import { Label } from "../Label";
import { InputField } from "../InputField";


export function EventForm() {
  return (
    <form className="event-form">
      <FormTitle>Preencha para criar um evento:</FormTitle>
      <FormField>
        <Label htmlFor="nome">
          Qual o nome do evento?
        </Label>
        <InputField type="text" id="nome" placeholder="Summer dev hits" />
      </FormField>
    </form>
  )
}
