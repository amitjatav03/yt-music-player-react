import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  audio: string;
  cover: string;
  category: string;
}

interface PlayerState {
  songs: Song[];
  currentSong: Song | null;
  currentIndex: number;

  isPlaying: boolean;

  currentTime: number;
  duration: number;

  volume: number;

  isShuffle: boolean;
  isRepeat: boolean;

  likedSongIds: number[];
}

const initialState: PlayerState = {
  songs: [],

  currentSong: null,
  currentIndex: 0,

  isPlaying: false,

  currentTime: 0,
  duration: 0,

  volume: 1,

  isShuffle: false,
  isRepeat: false,

  likedSongIds: [],
};

const playerSlice = createSlice({
  name: "player",

  initialState,

  reducers: {
    setSongs: (state, action: PayloadAction<Song[]>) => {
      state.songs = action.payload;

      if(!state.currentSong && action.payload.length > 0) {
        state.currentSong = action.payload[0];
        state.currentIndex = 0;
        state.isPlaying = false;
      }
    },

    playSong: (state, action: PayloadAction<number>) => {
      const index =
        state.songs.findIndex(
          (song) => song.id === action.payload
        );

      if (index === -1) return;

      state.currentIndex = index;
      state.currentSong = state.songs[index];
      state.currentTime = 0;

      state.isPlaying = true;
    },

    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },

    nextSong: (state) => {
      if(state.songs.length === 0) return;
      let nextIndex: number;

      if(state.isShuffle) {
        if(state.songs.length === 1) nextIndex = 0;
        else{
          do{
            nextIndex = Math.floor(Math.random()*state.songs.length);
          } while (nextIndex === state.currentIndex);
        }
      }

      else {
        nextIndex = (state.currentIndex+1)%state.songs.length;
      }

      state.currentIndex = nextIndex;
      state.currentSong = state.songs[nextIndex];
      state.currentTime = 0;

      state.isPlaying = true;
    },

    previousSong: (state) => {

      if(state.songs.length === 0) return;

      let previousIndex: number;
      if(state.currentIndex === 0) 
        previousIndex = state.songs.length-1;
      else 
        previousIndex = state.currentIndex-1;

      state.currentIndex = previousIndex;
      state.currentSong = state.songs[previousIndex];
      state.currentTime = 0;

      state.isPlaying = true;
    },

    setCurrentTime: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload;
    },

    setDuration: (state, action: PayloadAction<number>) => {
      state.duration = action.payload;
    },

    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload;
    },

    toggleShuffle: (state) => {
      state.isShuffle = !state.isShuffle;
    },

    toggleRepeat: (state) => {
      state.isRepeat = !state.isRepeat;
    },

    toggleLike: (state, action: PayloadAction<number>) => {
      const songId = action.payload;

      if(state.likedSongIds.includes(songId)) {
        state.likedSongIds = state.likedSongIds.filter(
          (id) => id !== songId
        );
      }
      else {
        state.likedSongIds.push(songId);
      }
    },
  },
});

export const {
  setSongs,
  playSong,
  togglePlay,
  nextSong,
  previousSong,
  setCurrentTime,
  setDuration,
  setVolume,
  toggleShuffle,
  toggleRepeat,
  toggleLike,
} = playerSlice.actions;

export default playerSlice.reducer;