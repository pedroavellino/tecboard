import './App.css'
import { EventForm } from "./components/EventForm";
function App() {

  return (
    <main>
      <header>
        <img src="/public/logo.png" alt="Logo do Tecboard" />
      </header>
      <section>
        <img src="/public/banner.png" alt="Banner da Home do Tecboard" />
      </section>
      <EventForm />
    </main>
  )
}

export default App
