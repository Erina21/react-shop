import React from 'react'
import Button from './components/Button'
import Input from './components/Input'
import './App.css'

function App() {
 
  return (
    <>
      <Button type="button" onClick={onClickEvent}><p>Click Here</p></Button> 
      <Input type="text" value="name" onChange={onChangeEvent}
        placeholder="Enter your name" label="Name" id="1" />
    </>
  )
}

export default App
