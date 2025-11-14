import React from 'react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom'
import { addToPastes, updateToPastes } from '../redux/PasteSlice';
// import {copy , PlusCircle} from 'lucide-react';
import toast from 'react-hot-toast';

const Home = () => {
    const [title, setTitle] = useState("");
    const [value, setValue] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch();
    const allPastes = useSelector((state) => state.paste.pastes);

    useEffect(() => {
        console.log("inside use effect")
        if (pasteId) {
            const paste = allPastes.find((p) => p._id === pasteId);
            if (paste) {
                console.log("page found");
                setTitle(paste.title);
                setValue(paste.content);
            }
        }
    }, [pasteId, allPastes])

    function CreatePaste() {
        const paste = {
            title: title,
            content: value,
            _id: pasteId || Date.now().toString(36) + Math.random().toString(36).substring(2),
            createAt: new Date().toISOString(),
        };



        if (pasteId) {
            //if paste id is present update the paste 
            dispatch(updateToPastes(paste));
        }
        else {
            //create
            dispatch(addToPastes(paste));
        }

        //after creation/update
        setTitle('');
        setValue("");
        setSearchParams({});
    }

    return (
        <div className=" flex flex-col items-center w-full px-4 sm:px-6 lg:px-10">
            <div className='flex flex-row sm-flex-row w-full max-w-3xl gap-3 mt-6 '>
                <input
                    className="flex-1 p-2  rounded-2xl pl-4 outline-none bg-grey  bg-gray-300  focus:ring-2 focus:ring-sky-400 text-sm sm:text-base"
                    type='text' placeholder='Enter title here'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    onClick={CreatePaste}
                    className="bg-sky-500 text-white px-4 py-2 rounded-2xl  hover:bg-sky-700 transition text-sm sm:text-base"
                >
                    {
                        pasteId ? "Update My Paste" : "Create My Paste"
                    }
                </button>
            </div>
            <div
                className='w-full  max-w-4xl mt-6 flex justify-center'>
                <textarea
                    className='w-full sm:w-[600px] h-[300px] sm:h-[350px] rounded-2xl p-4 bg-gray-900 text-white outline-none resize-none text-sm sm:text-base'
                    value={value}
                    placeholder='Enter content here....'
                    onChange={(e) => setValue(e.target.value)}
                    rows={20} />
            </div>
        </div>
    )
}

export default Home
