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
import TabTest from './components/custom-tabs/tab-test.jsx'
import ModalTest from './components/custom-modal-popup/model-test.jsx'
import GithubProfileFinder from './components/github-profile-finder/index.jsx'
import SearchAutoComplete from './components/search-autocomplete-with-api/index.jsx'
import TicTacToe from './components/tic-tac-toe/index.jsx'
import FeatureFlagGlobalState from './components/feature-flag/context/index.jsx'
import FeatureFlags from './components/feature-flag/index.jsx'
import UseFetchHookTest from './components/use-fetch/test.jsx'
import UseOnClickOutsideTest from './components/use-outside-click/test.jsx'
import UseWindowResizeTest from './components/use-window-resize/test.jsx'
import ScrollToTopAndBottom from './components/scroll-to-top-and-bottom/index.jsx'
import ScrollToSection from './components/scroll-to-top-and-bottom/scroll-to-section.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        {/* <Accordion /> */}
        {/* <RandomColor /> */}
        {/* <StarRating /> */}
        {/* <ImageSlider /> */}
        {/* <LoadMoreData /> */}
        {/* <TreeView /> */}
        {/* <QRCodeGenerator /> */}
        {/* <LightDarkMode /> */}
        {/* <ScrollIndicator /> */}
        {/* <TabTest /> */}
        {/* <ModalTest /> */}
        {/* <GithubProfileFinder /> */}
        {/* <SearchAutoComplete /> */}
        {/* <TicTacToe /> */}
        {/* <FeatureFlagGlobalState /> */}
        {/* <FeatureFlags /> */}
        {/* <UseFetchHookTest /> */}
        {/* <UseOnClickOutsideTest /> */}
        {/* <UseWindowResizeTest /> */}
        {/* <ScrollToTopAndBottom /> */}
        {/* <ScrollToSection /> */}
      </div>
    </>
  )
}

export default App
