import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <span style={{fontFamily: "var(--font-mono)", letterSpacing:"0.01em", textTransform:"uppercase"}}> 
          Demo Text 
        </span>
        <h1>
          <em style={{color: "var(--coral-ink)", fontStyle: "italic"}}>My portfolio page</em>
        </h1>
        <p>
            This is my demo text to test css style
        </p>
        <button style={{backgroundColor:"var(--ink)", color:"var(--paper-raised)", borderRadius:"var(--radius-pill)"}}>
          My Button
        </button>
      </main>
    </>
  )
}

export default App
