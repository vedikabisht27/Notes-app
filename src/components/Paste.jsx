import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/PasteSlice';
import toast from 'react-hot-toast';


const Paste = () => {
    const pastes = useSelector((state) => state.paste.pastes);

    const dispatch = useDispatch();

    const [searchTerm, setSearchTerm] = useState("");

    const filteredData = pastes.filter((pastes) => pastes.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    function handelDelete(pasteId) {
        dispatch(removeFromPastes(pasteId));

    }

    const handleShare= async(paste) =>{
        if(navigator.share){
            try{
                await navigator.share({
                    title:paste.title,
                    text:paste.content,
                    url:window.location.href,
                })
                // toast.success("note shared sucessfully")
            }
            catch(error){
                console.error('error sharing note:',error)
                toast.error("could not share the note")
            }
        }
    else{
        navigator.clipboard.writeText(`{paste.title} \n\n ${paste.content}`)
        toast("sharing not supported . note copied instead")
    }
    }
    return (
        <div className='flex flex-col item-center px-7 sm:px-6 lg:px-10 w-full'>
            <input className='w-full sm:w-2/3 lg:w-1/2 p-2 mt-4 rounded-xl outline-none bg-gray-200 focus:ring-2 focus:ring-sky-400'
                //  className='flex-1 p-1 w-150 rounded-2xl pl-4 outline-none bg-grey mt-4  bg-gray-300 no-border hover:border '
                type='search'
                placeholder='search here'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 w-full '>
                {
                    filteredData.length > 0 &&
                    filteredData.map(
                        (paste) => {
                            return (

                                <div
                                    className="border-sky-600  border-2 rounded-2xl  p-4 break-words bg-white shadow-md hover:shadow-lg transition duration-200 " key={paste?._id}>
                                    <div className='font-bold underline mb-2 text-sky-600 text-lg break-words'>
                                        {paste.title}
                                    </div>
                                    <div className='mb-4 break-words text-gray-700 text-sm sm:text-base'>
                                        {paste.content}
                                    </div>
                                    <div
                                        className='flex flex-wrap gap-3 justify-center sm:justify-evenly text-sm mt-4 '>
                                        <button><a className=' text-sky-500 hover:underline' href={`/?pasteId=${paste?._id}`}>Edit</a></button>
                                        <button>
                                            <a className=' text-sky-500 hover:underline' href={`/paste/${paste?._id}`}>View</a></button>
                                        <button className=' text-sky-500 hover:underline' onClick={() => handelDelete(paste?._id)}>delete</button>
                                        <button className=' text-sky-500 hover:underline' onClick={() => {
                                            navigator.clipboard.writeText(paste?.content)
                                            toast.success(" copied to clipboard")
                                        }}>Copy</button>
                                        <button className=' text-sky-500 hover:underline' onClick={() => handleShare(paste)}>Share</button>
                                    </div>
                                    <div className='m-3px text-center text-gray-300 text-xs mt-3'>
                                        Created : {new Date(paste.createAt).toLocaleString()}
                                    </div>




                                </div>

                            )
                        }
                    )
                }

            </div>
        </div>
    )
}

export default Paste
