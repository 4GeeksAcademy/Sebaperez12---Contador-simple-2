import React from 'react'
import ReactDOM from 'react-dom/client'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from '@fortawesome/free-solid-svg-icons';

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';


const root = ReactDOM.createRoot(document.getElementById('root'))

let contador = 0
const watch = <FontAwesomeIcon icon={faClock} size="3x" />;



setInterval(() => {
  const six = Math.floor((contador / 100000) % 10)
  const five = Math.floor((contador / 10000) % 10)
  const four = Math.floor((contador / 1000) % 10)
  const three = Math.floor((contador / 100) % 10)
  const two = Math.floor((contador / 10) % 10)
  const one = Math.floor((contador / 1) % 10)
  contador++

  root.render(
    <React.StrictMode>
      <Home digitWatch={watch} digitOne={one} digitTwo={two} digitThree={three} digitFour={four} digitFive={five} digitSix={six} />
    </React.StrictMode>,
  )

}, 1000)






