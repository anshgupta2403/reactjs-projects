import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Accordion from './components/accordion'
import RandomColor from './components/random-color'
import StarRating from './components/star-rating'
import ImageSlider from './components/image-slider'
import LoadMoreData from './components/load-more-data'
import TreeView from './components/tree-view'
import menus from './components/tree-view/data.js'
import QRCodeGenerator from './components/qr-code-generator/index.jsx'
import LightDarkMode from './components/light-dark-mode/index.jsx'
import ScrollIndicator from './components/scroll-indicator/index.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <ScrollIndicator url={'https://dummyjson.com/products?limit=100'}/>
      </div>
    </>
  )
}

export default App
