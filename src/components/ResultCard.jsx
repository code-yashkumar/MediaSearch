const ResultCard = ({ item }) => {
    const addToCollection=(item)=>{
    console.log(item);  
        const oldData= JSON.parse(localStorage.getItem('collection')) || []
        const newData=[...oldData,item]
        localStorage.setItem('collection',JSON.stringify(newData))
        console.log(newData);
        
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
                onClick={(e)=>{
                    e.preventDefault()
                    e.stopPropagation()
                    addToCollection(item)
                }}
                className="bg-indigo-700 text-white rounded px-3 py-1 cursor-pointer font-medium active:scale-95"
                >
                    Save
            </button>
        </div>
    </div>
  )
}

export default ResultCard   