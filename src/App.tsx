import './App.css'

function App() {

  return (
    <>
      <h1 className='title'>Marcador de partidas</h1>
      <label htmlFor="player">Introduce el nombre del jugador:</label>
      <input type="text" name="player" id="player" />
      <button type="submit">Añadir</button>
    </>
  )
}

export default App
