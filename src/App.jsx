import { useState } from 'react'


function App() {
  const [tally, setTally] = useState({ won: 0, lost: 0, draw: 0 })
  const [total, setTotal] = useState(0)
  const [combo, setCombo] = useState(0)
  const [record, setRecord] = useState([])
  const [status, setStatus] = useState('Select an option to begin!')

  const resolveDuel = (userPick) => {
    const options = ['rock', 'paper', 'scissors']
    const cpuPick = options[Math.floor(Math.random() * 3)]

    const winConditions = {
      rock: 'scissors',
      paper: 'rock',
      scissors: 'paper'
    }

    let matchResult = ''
    if (userPick === cpuPick) {
      matchResult = 'tie'
    } else if (winConditions[userPick] === cpuPick) {
      matchResult = 'win'
    } else {
      matchResult = 'loss'
    }

    setTotal(t => t + 1)

    const icons = { rock: '🪨', paper: '📄', scissors: '✂️' }
    const feedback = matchResult === 'win' ? 'Victory!' : matchResult === 'loss' ? 'Defeat!' : "Tie!"
    setStatus(`${icons[userPick]} vs ${icons[cpuPick]} — ${feedback}`)

    if (matchResult === 'win') {
      setTally(prev => ({ ...prev, won: prev.won + 1 }))
      setCombo(c => c + 1)
    } else if (matchResult === 'loss') {
      setTally(prev => ({ ...prev, lost: prev.lost + 1 }))
      setCombo(0)
    } else {
      setTally(prev => ({ ...prev, draw: prev.draw + 1 }))
      setCombo(0)
    }

    setRecord(prev => [
      { userPick, cpuPick, matchResult, id: Date.now() },
      ...prev
    ].slice(0, 10))
  }

  const restart = () => {
    setTally({ won: 0, lost: 0, draw: 0 })
    setTotal(0)
    setCombo(0)
    setRecord([])
    setStatus('New Game! Make a move.')
  }

  return (
    <div className="game-wrap">
      <header>
        <h1>  R-P-S PLAYGROUND ~AARYAN TANDEL</h1>
      </header>

      <div className="stats-row">
        <div className="card">
          <span className="val">{total}</span>
          <span className="lab">Games</span>
        </div>
        <div className="card">
          <span className="val">{combo}</span>
          <span className="lab">Combo</span>
        </div>
        <div className="card">
          <span className="val">{tally.won}</span>
          <span className="lab">Won</span>
        </div>
        <div className="card">
          <span className="val">{tally.lost}</span>
          <span className="lab">Lost</span>
        </div>
      </div>

      <div className="stage">
        {status}
      </div>

      <div className="btn-grid">
        <button className="btn" onClick={() => resolveDuel('rock')}>🪨</button>
        <button className="btn" onClick={() => resolveDuel('paper')}>📄</button>
        <button className="btn" onClick={() => resolveDuel('scissors')}>✂️</button>
      </div>

      <div className="logs">
        <div className="lab" style={{ marginBottom: '10px', display: 'block' }}>Recent Logs</div>
        {record.map(item => (
          <div key={item.id} className="log-row">
            <span>{item.userPick} vs {item.cpuPick}</span>
            <span className={`res-${item.matchResult}`}>{item.matchResult.toUpperCase()}</span>
          </div>
        ))}
        {record.length === 0 && <div className="log-row" style={{ opacity: 0.5 }}>Empty...</div>}
      </div>

      <button className="reset" onClick={restart}>RESTART SESSION</button>
    </div>
  )
}

export default App