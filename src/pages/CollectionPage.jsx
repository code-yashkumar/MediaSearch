import React from 'react'
import {useDispatch, useSelector} from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {
  const dispatch=useDispatch()
  const clearAll=()=>{
    dispatch(clearCollection())
  }

  const collection = useSelector(state=>state.collection.items)
  return (
    <div className='overflow-auto px-10'>
      {collection.length>0? <div className='flex justify-between mb-6 items-center'>
        <h2 className='text-xl font-medium'>Your Collection</h2>
        <button onClick={()=>{
          clearAll() 
        }} className='active:scale-95 transition cursor-pointer bg-red-600 px-5 py-2 text-base font-medium rounded '>Clear Collection</button>

      </div> : <h2 className='text-5xl py-10 text-gray-300 text-center font-medium'>Collection is empty</h2>}
      
      <div className="flex flex-wrap gap-5 justify-start w-full ">
      {collection.map((item,idx)=>{
        return <div key={idx}>
          <CollectionCard item={item} />
        </div>
      })}
    </div>
    </div>
  )
}

export default CollectionPage