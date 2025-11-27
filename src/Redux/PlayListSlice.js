import { createSlice } from "@reduxjs/toolkit";

const PlayListSlice = createSlice({
    name: "playList",
    initialState: [],
    reducers: {
        AddSong: (state, action)=>{
            let exist = state.find((song) => song.songIndex == action.payload.songIndex);
            if(exist){
                return 
            }
            else{
               state.push(action.payload);
            }
        },

        RemoveSong: (state,action) => {
          return state.filter((song) => song.songIndex !== action.payload)
        }

    }
})

export const {AddSong, RemoveSong} = PlayListSlice.actions;
export default PlayListSlice.reducer;