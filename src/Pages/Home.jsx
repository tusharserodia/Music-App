import React, { useContext, useEffect, useRef, useState } from 'react'
import { songsData } from '../songs'
import musicImg from "../assets/musicanim.webp";
import { MdKeyboardArrowDown, MdSkipPrevious } from 'react-icons/md';
import { IoPlay } from 'react-icons/io5';
import { BiSkipNext } from 'react-icons/bi';
import { dataContext } from '../Context/UserContext';
import { IoMdPause } from 'react-icons/io';
import Card from '../Components/Card';
import Player from '../Components/Player';

const Home = () => {
  let {audioRef, playingSong, playSong, pauseSong, nextSong, index, setIndex, prevSong} = useContext(dataContext);
  // console.log(audioRef);
  let [range, setRange] = useState(0);
  let [arrow, setArrow] = useState(false);

  useEffect(()=>{
    const updateProgress = () => {
      let duration = audioRef.current.duration || 0;
      let currentTime = audioRef.current.currentTime || 0;
      let progressPercentage = (currentTime/duration) * 100 || 0;
      setRange(progressPercentage);

      if(progress.current){
        progress.current.style.width = `${progressPercentage}%`;
      }
    }

    audioRef.current.addEventListener("timeupdate", updateProgress)

  })
  function handleRange(e){
    // console.log(e.target.value);
    let newRange = e.target.value;
    setRange(newRange);

    let duration = audioRef.current.duration;
    // console.log(duration);
    // console.log(audioRef.current.currentTime);
    audioRef.current.currentTime = (duration * newRange) / 100;
    console.log(audioRef.current.currentTime);
  }

  let progress = useRef(null);
  
  // audioRef.current.play();
  // const handlePlay = () => {
  //   if(audioRef.current){
  //     audioRef.current.play()
  //     .then(() => console.log("playback started"))
  //     .catch((error) => console.error("playback failed" , error));
  //   }
  // }
  return (
    <div className='w-full h-screen bg-black flex relative text-white'>
       <MdKeyboardArrowDown className={`absolute top-[25px] left-[10%] text-[30px] md:hidden
       ${arrow?"rotate-[-90deg]":null} cursor-pointer`}
       onClick={() => setArrow(prev => !prev)}/>

       {!arrow ? <>
       <div className='w-full md:w-[50%] h-full bg-black flex justify-start items-center pt-[20px] md:pt-[120px]
      flex-col gap-[30px]'>
       
          <h1 className='text-white font-semibold text-[20px]'>Now Playing</h1>
          <div className='w-[80%] max-w-[250px] h-[250px] object-fill rounded-md overflow-hidden relative'>
            <img src={songsData[index].image} alt='' className='w-[100%] h-[100%]'/>
            {playingSong ? 
            <div className='w-full h-full bg-black absolute top-0 opacity-[0.5] flex justify-center items-center'>
              <img src={musicImg} alt = "" className='w-[50%]'></img>
            </div>: null}
            {/* <div className='w-full h-full bg-black absolute top-0 opacity-[0.5] flex justify-center items-center'>
              <img src={musicImg} alt = "" className='w-[50%]'></img>
            </div> */}
          </div>

          <div>
            <div className='text-white text-[30px] font-bold'>{songsData[index].name}</div>
            <div className='text-gray-400 text-[18px] text-center'>{songsData[index].singer}</div>
          </div>

          <div className='w-[50%] flex justify-center items-center relative rounded-md'>
            <input type='range' className='appearance-none w-[100%] h-[7px] bg-gray-600
            rounded-md' id="range" onChange = {handleRange} value = {range}/>

            <div className={`bg-white h-[100%] absolute left-0 rounded-md`}
            ref={progress}></div>
          </div>

          <div className='text-white flex justify-center items-center gap-[20px]'>
            <MdSkipPrevious className='w-[28px] h-[28px] hover:text-gray-600'
            onClick={() => prevSong()}/>
            
            {!playingSong ? <div className='w-[50px] h-[50px] rounded-full bg-white text-black
            flex justify-center items-center hover:bg-gray-600 transition-all cursor-pointer'>
              <IoPlay className='w-[20px] h-[20px]'onClick={() => playSong()}/>
            </div>
            : 
            <div className='w-[50px] h-[50px] rounded-full bg-white text-black
            flex justify-center items-center hover:bg-gray-600 transition-all cursor-pointer'>
              <IoMdPause className='w-[20px] h-[20px]'onClick={() => pauseSong()}/>
            </div>
            }
            
             
            <BiSkipNext className='w-[28px] h-[28px] hover:text-gray-600'
            onClick={() => nextSong()}/>
          </div>
      </div>
      <div className='w-full md:w-[50%]  hidden h-full md:flex pt-[70px] md-flex flex-col gap-5 overflow-auto pb-[20px]'>
        {songsData.map((song) => (
           <Card name = {song.name} image = {song.image} singer = {song.singer} songIndex = {song.id-1}/>
        ) )}
        
      </div>
       </>: 
       <div className='w-full md:w-[50%] md:flex mt-[70px] flex items-center flex-col gap-5 overflow-auto  pb-[70px] h-[70%] relative'>
        <Player />
        {songsData.map((song) => (
           <Card name = {song.name} image = {song.image} singer = {song.singer} songIndex = {song.id-1}/>
        ) )}
        
      </div>}
      
      
        
      
    </div>
  )
}

export default Home
