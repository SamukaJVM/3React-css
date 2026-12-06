import './App.css'
import MyComponent from './assets/components/MyComponent'

function App() {

  return (
    <>
      <div className="App">
        {/* Global css */}
        <h1>React com CSS</h1>
        {/* Component css */}
        <MyComponent />
        <p>Este parágrafo( App.css ) pegou estilo do componente!</p>
      </div>
    </>
  )
}

export default App
