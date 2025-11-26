import './App.css'

function App() {

  return (
    <div className="app">
      <header>
        <h1>AFTiNox</h1>
      </header>
      <div className="main-container">
        <div className="content-area">
          <textarea placeholder="Enter your prompt..."></textarea>
          <button>Generate</button>
        </div>
        <div className="sidebar">
          <div className="settings">
            <h2>Settings</h2>
            <label htmlFor="model">Model</label>
            <select id="model">
              <option value="model1">Model 1</option>
              <option value="model2">Model 2</option>
            </select>
            <label htmlFor="temperature">Temperature</label>
            <input type="range" id="temperature" />
            <label htmlFor="length">Length</label>
            <input type="range" id="length" />
          </div>
          <div className="history">
            <h2>History</h2>
            <ul>
              <li>History item 1</li>
              <li>History item 2</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
