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
        {/* Inline css */}
        <p
          style={{
            color: "blue",
            padding: "25px",
            borderTop: "2px solid blue",
          }}
        >
          Este elemento foi estilizado inline
        </p>
      </div>
    </>
  )
}

export default App
