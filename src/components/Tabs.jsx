import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/seachSlce'

const Tabs = () => {
	const tabs = ['photos','videos','gif']
    const dispatch = useDispatch()
	const activeTab= useSelector((state)=>state.search.activeTabs)

    return (
	<div className='flex gap-5 p-10 '>
		{tabs.map(function(elem,idx){
			return (
				<button
					className={`${activeTab===elem ? 'bg-blue-500' : 'bg-gray-500'} px-4 py-2 rounded cursor-pointer transition active:scale-95`}
					key={idx}
		 	    onClick={()=>{
            dispatch(setActiveTabs(elem))
          }}
				>
					{elem}
				</button>
			)
		})}
	</div>
    )
}

export default Tabs