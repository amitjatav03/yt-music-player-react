import {useEffect, useRef} from "react";
import {useDispatch, useSelector} from "react-redux";
import type { RootState } from "../redux/store";

import {
  togglePlay,
  nextSong,
  previousSong,
  setCurrentTime,
  setDuration,
  setVolume,
  toggleShuffle,
  toggleRepeat,
  toggleLike,
} from "../redux/playerSlice";

import {AiFillLike, AiFillStepBackward, AiFillStepForward, AiOutlineLike} from "react-icons/ai";
import {FaPlay, FaPause} from "react-icons/fa";
import {SlVolume2, SlVolumeOff} from "react-icons/sl";

import { RxLoop } from "react-icons/rx";
import { LuShuffle } from "react-icons/lu";
import "./MusicPlayer.css";


const MusicPlayer = () => {
  const dispatch = useDispatch();

  const audioRef =
    useRef<HTMLAudioElement | null>(
      null
    );

  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    isShuffle,
    isRepeat,
    likedSongIds,
  } = useSelector((state: RootState) => state.player);

  useEffect(() => {
    if (!audioRef.current || !currentSong) 
      return;

    const audio = audioRef.current;

    audio.src =currentSong.audio;
    audio.currentTime = 0;
    audio.load();

    if (isPlaying) {
      audio.play()
        .catch((error) => {
          console.log(
            "Auto play error:",
            error
          );
        });
    }

  }, [currentSong, isPlaying]);

  useEffect(() => {
    if(!audioRef.current) return;
    const audio = audioRef.current;

    if(isPlaying) {
      audio.play()
        .catch((error) => {
          console.log(
            "Play error:",
            error
          );
        });
    }
    else audio.pause();

  }, [isPlaying]);


  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  const handleTimeUpdate =
    () => {
      if (!audioRef.current) return;

      dispatch(setCurrentTime(audioRef.current.currentTime));

    };


  const handleLoadedMetadata = () => {
      if (!audioRef.current) return;

      const audioDuration = audioRef.current.duration;
      dispatch(setDuration(audioDuration));
    };


  const handleEnded = () => {
      if(!audioRef.current) return;

      if(isRepeat) {
        audioRef.current.currentTime = 0;

        audioRef.current.play()
        .catch((error) => {
          console.log("Repeat error:", error);
        });

        return;
      }

      dispatch(nextSong());
    };


  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time =Number(e.target.value);
    if(!audioRef.current) {return;}

    audioRef.current.currentTime = time;
    dispatch(setCurrentTime(time));
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    dispatch(setVolume(newVolume));
  };

  const handleMute = () => {
      if(volume > 0) dispatch(setVolume(0));
      else dispatch(setVolume(1));
  };

  const formatTime = (time: number) => {
    if(!time) return "0:00";

    const minutes = Math.floor(time/60);
    const seconds = Math.floor(time%60).toString().padStart(2, "0");

    return `${minutes}:${seconds}`;

  };

  if(!currentSong) return null;

  return (
    <div id="music-player">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      <input
        type="range"
        id="timeline"
        min="0"
        max={duration || 0}
        value={currentTime}
        onChange={handleSeek}
      />


      <div id="player-left">
        <AiFillStepBackward
          className="btn"
          id="prev-btn"
          onClick={() => {dispatch(previousSong())}}
        />

        {isPlaying 
        ? (<FaPause className="btn" id="pause-btn" onClick={() => {dispatch(togglePlay())}} />) 
        : (<FaPlay className="btn" id="play-btn" onClick={() => {dispatch(togglePlay())}} />
        )}

        <AiFillStepForward
          className="btn"
          id="next-btn"
          onClick={() => {dispatch(nextSong())}}
        />

        <div id="time">
          <span id="current-time">{formatTime(currentTime)}</span>
          {" / "}
          <span id="total-time">{formatTime(duration)}</span>
        </div>
      </div>

      <div id="player-mid">
        <img id="song-img" src={currentSong.cover}/>
        <div id="song-info">
          <h2>{currentSong.title}</h2>
          <h3>{currentSong.album}</h3>
        </div>

        {likedSongIds.includes(currentSong.id)
        ? (<AiFillLike
            className="btn"
            id="liked-btn"
            onClick={() => {dispatch(toggleLike(currentSong.id))}}
          />)
        : (<AiOutlineLike
            className="btn"
            id="unliked-btn"
            onClick={() => {dispatch(toggleLike(currentSong.id))}}
          />)}

      </div>

      <div id="player-right">
        {(volume > 0) 
        ? (<SlVolume2 className="btn" id="volume-btn" onClick={handleMute}/>) 
        : (<SlVolumeOff className="btn" id="mute-btn" onClick={handleMute}/>
        )}

        <input
          type="range"
          id="volume-slider"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolume}
        />

        <RxLoop
          className={`btn ${isRepeat ? "active" : ""}`}
          id="loop-btn"
          onClick={() => {dispatch(toggleRepeat())}}
        />

        <LuShuffle 
          className={`btn ${isShuffle ? "active" : ""}`}
          id="shuffle-btn"
          onClick={() => {dispatch(toggleShuffle())}}
        />
      </div>
    </div>
  );
};


export default MusicPlayer