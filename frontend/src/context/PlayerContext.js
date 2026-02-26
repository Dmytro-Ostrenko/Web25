import React, { createContext, useState } from 'react';

export const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [queue, setQueue] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(80);

  return (
    <PlayerContext.Provider value={{ currentTrack, setCurrentTrack, queue, setQueue, playing, setPlaying, volume, setVolume }}>
      {children}
    </PlayerContext.Provider>
  );
}
