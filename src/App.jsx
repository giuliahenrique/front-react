import { useState } from "react";

function App(){
  const[time_, setTime_] = useState('Vasco')
  let time = 'Vasco'

function mudarTime(){
  setTime_('flamengo')
  time = 'flamengo'
  alert (time)
}

  return (
  <div>
    <h1>Time ruim: {time_} </h1>
    <button onClick={mudarTime}>Mudar Time</button>
  </div>
  )
}

export default App;