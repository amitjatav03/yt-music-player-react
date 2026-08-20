import { IoMdHome } from 'react-icons/io'
import './Sidebar.css'
import { Link } from 'react-router-dom'
import { GrUpgrade } from 'react-icons/gr'
import { IoLibraryOutline } from 'react-icons/io5'
import { MdOutlineExplore } from 'react-icons/md'

const Sidebar = () => {
  return (
    <div id='sidebar'>
        <Link className='links' to={'/'}>
            <IoMdHome className='link-icons' />
            <span>Home</span>
        </Link>
        <Link className='links' to={'/explore'}>
            <MdOutlineExplore className='link-icons' />
            <span>Explore</span>
        </Link>
        <Link className='links' to={'/library'}>
            <IoLibraryOutline className='link-icons' />
            <span>Library</span>
        </Link>
        <Link className='links' to={'/upgrade'}>
            <GrUpgrade className='link-icons' />
            <span>Upgrade</span>
        </Link>
    </div>
  )
}

export default Sidebar