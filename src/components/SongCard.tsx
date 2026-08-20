import { useDispatch } from 'react-redux';
import './SongCard.css'
import { playSong } from '../redux/playerSlice';

type Song = {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  audio: string;
  cover: string;
  category: string;
};

type SongCardProps = {
  song: Song;
};

const SongCard = ({song}: SongCardProps) => {
    const dispatch = useDispatch();

    const handlePlay = () => {
        dispatch(playSong(song.id));
    };

  return (
    <div id="song-card" onClick={handlePlay}>
        <img id="song-cover" src={song.cover} alt="" />
        <h3 id="song-title">{song.title}</h3>
        <p id="song-artist">{song.artist}</p>
    </div>
  )
}

export default SongCard