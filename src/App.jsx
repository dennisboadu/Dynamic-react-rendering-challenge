import {useState} from 'react'

function App() {
  const [items, setItems] = useState([]); //storing items in state
  const [input, setInput] = useState("");

  //handling addItem button
  const handleAddItem = () => {
    if(!input.trim()) return;
    setItems([...items, input.trim()]);
    setInput("")
  }

  //remove item by index
  const removeItem = (index) =>{
    setItems(items.filter((_, i) => i !== index))
  }


  return(
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh'}}>
        <div>
          <h1>Item List</h1>

          <div>
            <input value={input} 
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Enter item'
            />
            <button onClick={handleAddItem} disabled={!input.trim()}>Add</button>
          </div>

          {/* counter that updates dynamically displaying total number of lists */}
          <h3>Total Items: {items.length}</h3>

          {/* Conditional rendering */}
          { items.length === 0 ? (
            <p>This list is empty. Add some items!</p>
            ) : (
              <ul>
                {
                  items.map((item, index) => 
                  <li key={index}>
                    {item}{" "}
                    <button onClick={() => removeItem(index)}>
                      remove
                    </button>
                  </li>)
                }
              </ul>
          
            )

          }


        </div>
    </div>
  )

}

export default App