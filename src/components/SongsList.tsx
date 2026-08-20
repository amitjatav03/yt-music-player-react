import SongCard from '../components/SongCard'
import Songs from '../assets/music.json';
import './SongsList.css'

interface SongListProps {
    songlistTitle: string;
}

const SongsList = ({ songlistTitle }: SongListProps) => {
  return (
    <div id="songs-container">
        <h1 id='list-title'>{ songlistTitle }</h1>
        <div id="songs-list">
            {
                Songs.map((song) => (
                    <SongCard song={song} />
                ))
            }
        </div>
    </div>
  )
}

export default SongsList