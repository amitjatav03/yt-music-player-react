import { RxHamburgerMenu } from 'react-icons/rx'
import ytMusicIcon from '../assets/yt-music-icon.svg'
import { MdCast } from 'react-icons/md'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav>
        <div id='nav-left'>
            <RxHamburgerMenu fontSize={22} />
            <img id='yt-music-icon' src={ytMusicIcon} alt="" />
            <input 
                type="text"
                placeholder={`🔍︎   Search songs, albums, artists, podcasts`}
                id='search-bar'
            />
        </div>

        <div id='nav-right'>
            <MdCast fontSize={22} />
            <div id='profile-icon'>
                A
            </div>
        </div>
    </nav>
  )
}

export default Navbar