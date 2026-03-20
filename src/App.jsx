
import './App.css'

//NO REACT, COMPONENTES SÃO FUNÇÕES!!!
//POR PADRÃO DO REACT, OS COMPONENTES SÃO ESCRITOS EM CAMELCASE

function EventForm() {
  return (
    <form className="event-form">
      <h2>Preencha para criar um evento:</h2>
      <fieldset>
        <label htmlFor="nome">
          Qual o nome do evento?
        </label>
        <input type="text" id="nome" />
      </fieldset>
    </form>
  )
}

function App() {

  return (
    <main>
      <header>
        <img src="/public/logo.png" alt="" />
      </header>
      <section>
        <img src="/public/banner.png" alt="" />
      </section>
      <EventForm />
    </main>
  )
}

export default App
