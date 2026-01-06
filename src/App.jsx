import { useState } from 'react'
import './App.css'

function App() {
  const[value,setValue]=useState("")


  function getvalue(e){
    setValue(value + e.target.value )
    console.log(e.target.value) 
  }

  return (

    <div className="all">
      <div className="contant">
        <input className='cal' type="text" placeholder='88888888' readOnly value={value} />
        <div>
          <input className="input" type="button" value="AC"  onClick={()=>{setValue("")}} />
        <input className="input" type="button" value="DE" onClick={()=>{setValue(value.slice(0, -1))}} />
        <input className="input" type="button" value="." onClick={getvalue}/>
        <input className="input" type="button" value="/" onClick={getvalue}/>
        </div>
        <div>
          <input className="input" type="button" value="7"onClick={getvalue} />
        <input className="input" type="button" value="8" onClick={getvalue}/>
        <input className="input" type="button" value="9" onClick={getvalue}/>
        <input className="input" type="button" value="*" onClick={getvalue}/>
        </div>
        <div>
          <input className="input" type="button" value="4" onClick={getvalue}/>
        <input className="input" type="button" value="5" onClick={getvalue}/>
        <input className="input" type="button" value="6" onClick={getvalue}/>
        <input className="input" type="button" value="+" onClick={getvalue}/>
        </div>
        <div>
          <input className="input" type="button" value="1" onClick={getvalue}/>
        <input className="input" type="button" value="2" onClick={getvalue}/>
        <input className="input" type="button" value="3" onClick={getvalue}/>
        <input className="input" type="button" value="-" onClick={getvalue}/>
        </div>
        <div>
          <input className="input" type="button" value="00" onClick={getvalue}/>
        <input className="input" type="button" value="0" onClick={getvalue}/>
        <input className="input box" type="button" value="=" onClick={()=>{setValue(eval(value))}} />
        </div>
      </div>
    </div>

  )
}

export default App
