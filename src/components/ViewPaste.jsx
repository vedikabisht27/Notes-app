import React from 'react'
import { Copy ,StickyNote} from "lucide-react";
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom'
import { addToPastes, updateToPastes } from '../redux/PasteSlice';
import toast from "react-hot-toast"


const ViewPaste = () => {

  const { id } = useParams();
  const pastes = useSelector((state) => state.paste.pastes);

  const paste = pastes.find((p) => p._id === id);


  console.log("final paste :", paste);
  console.log("👉 Route id from URL:", id);
  console.log("👉 Redux pastes:", pastes);
  console.log("👉 All paste IDs:", pastes.map(p => p._id));

  if (!paste) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-500">
        <p>Loading paste or not found 😕</p>
      </div>
    );
  }

 
  return (
    <div className="flex flex-col items-center w-full px-4 sm:px-6 lg:px-10">
      
      {/* Title input box */}
      <div className="flex flex-row w-full max-w-3xl gap-3 mt-6">
        <input
          className="flex-1 p-2 rounded-2xl pl-4 outline-none bg-gray-300 text-black text-sm sm:text-base cursor-not-allowed"
          type="text"
          value={paste.title}
          disabled
        />
        <button
          onClick={() => {
            navigator.clipboard.writeText(paste.content);
            toast.success("Copied to Clipboard!");
          }}
          className="bg-sky-500 text-white px-4 py-2 rounded-2xl hover:bg-sky-700 transition text-sm sm:text-base flex items-center gap-1"
        >
          <Copy size={18} />
          Copy
        </button>
      </div>

      {/* Content area */}
      <div className="w-full max-w-4xl mt-6 flex justify-center">
        <textarea
          className="w-full sm:w-[600px] h-[300px] sm:h-[350px] rounded-2xl p-4 bg-gray-900 text-white outline-none resize-none text-sm sm:text-base"
          value={paste.content}
          disabled
          placeholder="No Content..."
          rows={20}
        />
      </div>
    </div>
  );

};

export default ViewPaste
