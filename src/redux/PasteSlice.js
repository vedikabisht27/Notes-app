import { createSlice } from '@reduxjs/toolkit'
import toast, { Toaster } from 'react-hot-toast';

const initialState = {
  pastes:localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem('pastes')): []
};



export const PasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state , action) => {
      const paste=action.payload;

    // check if title already exist
    const isDuplicate= state.pastes.some(p => p.title === paste.title);
    if(isDuplicate){
      toast.error("A paste with this title already exist!");
    }else{
      state.pastes.push(paste);
      localStorage.setItem("pastes" ,JSON.stringify(state.pastes));
      toast.success("paste created successfully")

    }
      

    },
    updateToPastes: (state , action) => {
      const paste=action.payload;
      const index=state.pastes.findIndex((item) =>
        item._id === paste._id
    )
    if(index>=0){
      //if course is found in pastes, update it
      state.pastes[index] =paste
      //update to local storage
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      //show toast
      toast.success("paste updated")
    }
      },
    resetToPastes: (state, action) => {
      state.pastes=[];

      //update to local storage
      localStorage.removeItem("pastes");
    },
    removeFromPastes:(state,action)=>{
      const pasteId= action.payload;
       console.log(pasteId);
       const index =state.pastes.findIndex((item) =>
      item._id ===pasteId);

       if(index>=0){

        //if the course is found in local storage , remove it
        state.pastes.splice(index,1);
        //update paste to local storage 
        localStorage.setItem("pastes" , JSON.stringify(state.pastes));
        //show toast
        toast.success("paste deleted");
       }

    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes , updateToPastes,resetToPastes,removeFromPastes} = PasteSlice.actions

export default PasteSlice.reducer