import { Moon, Sun } from 'lucide-react'
import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [theme, setTheme] = useState('light')

  return (
    // ask about this 
    <div className={`app ${theme}`}> 
      
      <h1>Theme Switching App</h1>

      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className={theme === 'light' ? 'light-button' : 'dark-button'}>
        {theme === 'light' ? (
          <>
            Switch to Dark <Moon />
          </>
        ) : (
          <>
            Switch to Light <Sun />
          </>
        )}
      </button>

    </div>
  )
}

export default App