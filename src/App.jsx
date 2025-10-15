import { useState } from 'react'
import './App.css'

export const App=() => {
  const [isActive, setActive] = useState(true)
  const [isDarkMode] = useState(window.matchMedia('(prefers-color-scheme: dark)').matches)
  const backgroundColor = !isDarkMode ? 'white' : 'black';
  const color = !isDarkMode ? 'green' : 'red';
  return (
    <>
      <div className='border' style={{backgroundColor, color}}>
       App
       <BoxComponent isActive={isActive} />
        <ButtonComponent isActive={isActive} setActive={setActive}>
        </ButtonComponent>
       App szintű state: {isActive ? 'Aktiv' : 'Inaktiv'}

       <h2 style={{color}}>{isDarkMode == true ? "Light mode": "Dark mode"}</h2>
      </div>
    </>
  )
}
function ButtonComponent({isActive, setActive}) {
  return ( 
    <div style={{
      width: "200px",
      height: "200px"}}
      className='p-2 m-5 rounded border'>
        <button className='btn btn-success m-2 bi bi-amd' disabled={isActive} onClick={() => setActive(true)}>Aktiválás</button>
        <button className='btn btn-dunger m-2 bi bi-amd' disabled={!isActive} onClick={() => setActive(false)}>Deaktiválás</button>
    </div> 
  )
}
function BoxComponent(props) {
  return (
    <div className='p-2 m-5 rounded text-light'
    style={{
        width: '200px', 
        height: '200px', 
        backgroundColor: props.isActive ? 'green' : 'firebrick'}} >
        {props.isActive ? 'Aktiv' : 'Inaktiv'}
    </div>
  )
}

export default App
