import {fetchPhotos,fetchVideos, fetchGif} from "../api/mediaApi"
import { setError,setLoading,setResults } from "../redux/features/seachSlce"
import { useDispatch,useSelector } from "react-redux"
import { useEffect } from "react"
import ResultCard from "./ResultCard"
const ResultGrid = () => {
    const dispatch=useDispatch()
    const {query,activeTabs,results,loading,error}=useSelector((store)=>store.search)
    useEffect(function(){
        if(!query) return 
        const getData= async ()=>{
            try {
                dispatch(setLoading())
                let data = []
                if (activeTabs=='photos'){
                    let response= await fetchPhotos(query)
                    data=response.results.map((item)=>({
                    id:item.id,
                    type:'photo',
                    title:item.alt_description,
                    thumbnail:item.urls.small,
                    src:item.urls.full,
                    url: item.links.html
                    }))
                }
                if (activeTabs=='videos'){
                let response= await fetchVideos(query)
                data=response.videos.map((item)=>({
                    id:item.id,
                    type:'video',
                    title:item.user.name || 'video',
                    thumbnail:item.image,
                    src:item.video_files[0].link,
                    url:item.url
                }))
                }
                if (activeTabs=='gif'){
                let response= await fetchGif(query)
                // console.log(response.data[1].bitly_gif_url);
                
                data=response.data.map((item)=>({
                    id:item.id,
                    type:'gif',
                    title:item.title || 'gif',
                    thumbnail:item.images.preview_gif.url,
                    src:item.images.original.url,
                    url:item.bitly_gif_url
                }))
                }
                dispatch(setResults(data))
            } catch (err) {
                dispatch(setError(err.message))
            }
        
        }
    getData()
    },[query,activeTabs,dispatch])

    if(error) return <h1>error</h1>
    if(loading) return <h1>loading...</h1>

    return (
    <div className="flex flex-wrap gap-5 justify-center w-full overflow-auto px-10">
        {results.map((item,idx)=>{
            return <div key={idx} className="rounded-md overflow-hidden" > 
                        <a target="_blank" href={item.url}>
                            <ResultCard item={item} />
                        </a>
                    </div>
        })}
    </div>
  )
}

export default ResultGrid       