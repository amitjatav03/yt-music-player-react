import Navbar from "./components/Navbar"
import './App.css'
import MusicPlayer from "./components/MusicPlayer"
import Sidebar from "./components/Sidebar"
import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Explore from "./pages/Explore"
import Library from "./pages/Library"
import Upgrade from "./pages/Upgrade"

const App = () => {
  return (
    <div id='main'>
      <Navbar />
      <div id="content-section">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/library" element={<Library />} />
          <Route path="/upgrade" element={<Upgrade />} />
        </Routes>
      </div>
      <MusicPlayer />
    </div>
  )
}

export default App