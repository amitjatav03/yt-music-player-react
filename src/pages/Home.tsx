import { useEffect } from 'react';
import SongsList from '../components/SongsList'
import './Home.css'
import { useDispatch } from 'react-redux';
import songs from "../assets/music.json";
import { setSongs } from '../redux/playerSlice';


const Home = () => {
    const dispatch = useDispatch();

    useEffect(() => {
    dispatch(setSongs(songs));
    }, [dispatch]);

  return (
    <div id="home">
        <SongsList songlistTitle={'Playing Latest'} />
        <SongsList songlistTitle={'Trending Music'} />
    </div>
  )
}

export default Home