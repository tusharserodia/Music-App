import React from 'react'
import Player from '../Components/Player'
import { useSelector } from 'react-redux';
import Card from '../Components/Card';


const PlayList = () => {
  let songs = useSelector(state => state.playlist);
  console.log(songs);
  return (
    <div className='w-[100%] h-[100vh] bg-black flex justify-start items-center flex-col pt-[20px] md:pt-[100px] gap-[30px]'>
       <Player />
        {!songs.length<1 ? <>
           <h1 className='text-white font-semibold text-[20px]'>Play List</h1>
         <div className='w-[100%] h-[65%] md:h-[100%] flex flex-col justify-start items-center gap-[20px]  overflow-auto'>
         {songs.map((song) => (
          <Card name = {song.name} image = {song.image} singer = {song.singer} songIndex = {song.songIndex} />
         ))}
       </div></> : 
          <div className='text-gray-700 text-[30px] font-semibold '>
            Not Songs in playlist
          </div>
       }
       
       
       
    </div>
  )
}

export default PlayList