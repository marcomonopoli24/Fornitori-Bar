import React from 'react'

function App() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh',
      fontFamily: 'sans-serif' 
    }}>
      <h1>🚀 Fornitori Bar Online!</h1>
      <p>Il collegamento tra GitHub e Vercel funziona correttamente.</p>
      <div style={{ padding: '20px', background: '#f0f0f0', borderRadius: '10px' }}>
         Incolla qui il codice del tuo progetto originale per vederlo live!
      </div>
    </div>
  )
}

export default App