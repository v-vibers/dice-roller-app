import { useState } from 'react'
import './App.css'

interface DiceRoll {
  id: number
  dice: number[]
  total: number
  timestamp: Date
}

function App() {
  const [diceCount, setDiceCount] = useState(1)
  const [diceType, setDiceType] = useState(6)
  const [currentRoll, setCurrentRoll] = useState<number[]>([])
  const [rollHistory, setRollHistory] = useState<DiceRoll[]>([])
  const [isRolling, setIsRolling] = useState(false)

  const rollDice = () => {
    setIsRolling(true)
    
    setTimeout(() => {
      const newRoll = Array.from({ length: diceCount }, () => 
        Math.floor(Math.random() * diceType) + 1
      )
      
      const total = newRoll.reduce((sum, die) => sum + die, 0)
      
      const rollRecord: DiceRoll = {
        id: Date.now(),
        dice: newRoll,
        total,
        timestamp: new Date()
      }
      
      setCurrentRoll(newRoll)
      setRollHistory(prev => [rollRecord, ...prev.slice(0, 9)])
      setIsRolling(false)
    }, 500)
  }

  const clearHistory = () => {
    setRollHistory([])
    setCurrentRoll([])
  }

  const getDiceEmoji = (value: number) => {
    const emojiMap: { [key: number]: string } = {
      1: '⚀',
      2: '⚁', 
      3: '⚂',
      4: '⚃',
      5: '⚄',
      6: '⚅'
    }
    return emojiMap[value] || value.toString()
  }

  return (
    <div className="dice-app">
      <h1>🎲 Dice Roller</h1>
      
      <div className="controls">
        <div className="control-group">
          <label htmlFor="dice-count">Number of Dice:</label>
          <select 
            id="dice-count"
            value={diceCount} 
            onChange={(e) => setDiceCount(Number(e.target.value))}
            disabled={isRolling}
          >
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>
        
        <div className="control-group">
          <label htmlFor="dice-type">Dice Type:</label>
          <select 
            id="dice-type"
            value={diceType} 
            onChange={(e) => setDiceType(Number(e.target.value))}
            disabled={isRolling}
          >
            <option value={4}>D4</option>
            <option value={6}>D6</option>
            <option value={8}>D8</option>
            <option value={10}>D10</option>
            <option value={12}>D12</option>
            <option value={20}>D20</option>
          </select>
        </div>
      </div>

      <div className="roll-section">
        <button 
          className={`roll-button ${isRolling ? 'rolling' : ''}`}
          onClick={rollDice}
          disabled={isRolling}
        >
          {isRolling ? '🎲 Rolling...' : '🎲 Roll Dice'}
        </button>
        
        {currentRoll.length > 0 && (
          <div className="current-roll">
            <div className="dice-display">
              {currentRoll.map((die, index) => (
                <div key={index} className="die">
                  {diceType <= 6 ? getDiceEmoji(die) : die}
                </div>
              ))}
            </div>
            <div className="roll-total">
              Total: <span className="total-value" data-testid="total-value">{currentRoll.reduce((sum, die) => sum + die, 0)}</span>
            </div>
          </div>
        )}
      </div>

      {rollHistory.length > 0 && (
        <div className="history-section">
          <div className="history-header">
            <h2>Roll History</h2>
            <button className="clear-button" onClick={clearHistory}>
              Clear History
            </button>
          </div>
          
          <div className="history-list">
            {rollHistory.map((roll) => (
              <div key={roll.id} className="history-item">
                <div className="history-dice">
                  {roll.dice.map((die, index) => (
                    <span key={index} className="history-die">
                      {diceType <= 6 ? getDiceEmoji(die) : die}
                    </span>
                  ))}
                </div>
                <div className="history-total">Total: {roll.total}</div>
                <div className="history-time">
                  {roll.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
