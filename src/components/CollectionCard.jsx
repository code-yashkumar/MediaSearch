import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'

const CollectionCard = ({ item }) => {
        const dispatch = useDispatch()
        const removeFromCollection=(item)=>{
             dispatch(removeCollection(item))
             dispatch(removeToast())
        }

  return (
    <div className='h-80 relative w-[22vw] bg-white rounded'>
        <div className="h-full">
            {item.type=='photo'? <img className="h-full w-full object-cover object-center" 
            src={item.src} alt=""/>:''}
            {item.type=='video'? <video className="h-full w-full object-cover object-center" 
            src={item.src} autoPlay loop muted/>:''}
            {item.type=='gif'? <img className="h-full w-full object-cover object-center" 
            src={item.src} alt=""/>:''}
        </div>
        <div id="bottom" className="flex gap-2 justify-between items-center w-full px-6 py-8 absolute bottom-0 text-white">
            <h3 id="cardTitle" className=' text-lg font-semibold capitalize '>{item.title}</h3>
            <button 
                onClick={()=>{
                    removeFromCollection(item);
                }}
                className="bg-indigo-700 text-white rounded px-3 py-1 cursor-pointer font-medium active:scale-95"
                >
                    Remove
            </button>
        </div>
    </div>
  )
}

export default CollectionCard