import {useSelector} from "react-redux";
import type { RootState } from "../redux/store";
import Songs from "../assets/music.json";
import SongCard from "../components/SongCard";
import './Library.css';

const Library = () => {

  const likedSongIds = useSelector(
    (state: RootState) => state.player.likedSongIds
  );

  const likedSongs = Songs.filter(
    (song) => likedSongIds.includes(song.id)
  );

  return (
    <div id="library">
      <h1>Liked Songs</h1>

      <div id="liked-songs-list">
        {likedSongs.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </div>
    </div>
  )
}

export default Library