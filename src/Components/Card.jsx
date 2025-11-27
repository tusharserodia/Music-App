import React, { useContext } from 'react'
import { songsData } from '../songs'
import { MdOutlinePlaylistRemove, MdPlaylistAdd } from 'react-icons/md'
import { GoHeart, GoHeartFill } from 'react-icons/go'
import { dataContext } from '../Context/UserContext'
import { useDispatch, useSelector } from 'react-redux'
import { AddSong, RemoveSong } from '../Redux/PlayListSlice'
import { AddLiked, RemoveLiked } from '../Redux/LikedSlice'

const Card = ({name, image, singer, songIndex}) => {
    let {playSong, index, setIndex} = useContext(dataContext);
    let dispatch = useDispatch();
    let gaana = useSelector(state=>state.playlist)
    const songExistInPlayList = gaana.some((song) => (song.songIndex == songIndex))
    
    // console.log(songExistInPlayList);

    let likedSong = useSelector(state => state.liked);
    const songExistInLiked = likedSong.some((song) => (song.songIndex == songIndex))
    
  return (
    <div className='w-[90%] h-[70px] md:h-[120px] bg-gray-800 rounded-lg p-[5px] md:p-[10px] flex justify-center
    hover:bg-gray-600 transition-all'>
        <div className='flex justify-start items-center gap-[20px] w-[80%] h-[100%] cursor-pointer' onClick={() => {
            setIndex(songIndex)
            playSong()}}>
            <div>
              <img src={image} alt='' className='w-[60px] max-h-[60px] md:max-h-[100px] md:w-[100px] rounded-lg'/>
            </div>

            <div className='text-[16px] md:text-[20px]'>
                <div className='text-white text-[1.1em] font-semibold '>{name}</div>
                <div className='text-gray-400 text-[0.7em] font-semibold '>{singer}</div>
            </div>
        </div>
        <div className='flex justify-center items-center gap-[20px] w-[20%] h-[100%] text-[16px] md:text-[20px]'>
          {!songExistInPlayList && (<div onClick={() => dispatch(AddSong({name:name, image:image, singer:singer, songIndex:songIndex}))}>
             <MdPlaylistAdd className='text-white text-[1.5em] cursor-pointer'/>
          </div>) }

          {songExistInPlayList && (<div onClick={() => dispatch(RemoveSong( songIndex))}>
             <MdOutlinePlaylistRemove className='text-white text-[1.5em] cursor-pointer'/>
          </div>)}
          
          {!songExistInLiked && (<div onClick={() => dispatch(AddLiked({name:name, image:image, singer:singer, songIndex:songIndex}))}>
            <GoHeart className='text-white text-[1.3em] cursor-pointer'/>
          </div>)}

          {songExistInLiked && (<div onClick={() => dispatch(RemoveLiked(songIndex))}>
            <GoHeartFill className='text-white text-[1.3em] cursor-pointer'/>
          </div>)}
          
        </div>
    </div>
  )
}

export default Card