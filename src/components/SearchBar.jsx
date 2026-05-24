import { useState } from "react"
import {useDispatch} from 'react-redux'
import { setQuery } from "../redux/features/seachSlce"

const SearchBar = () => {
    const [text, setText] = useState('')

    const dispatch = useDispatch()

    const submitHandler=(e)=>{
        e.preventDefault()
        // console.log(text);
        dispatch (setQuery(text))
        setText('');
        
    }
  return (
    <div >
        <form onSubmit={(e)=>{
            submitHandler(e)
        }} className="flex p-10 gap-5 bg-(--c1) ">
            <input 
            className=" w-full border-2 px-4 py-2 text-xl rounded-lg outline-none"
            type="text" 
            value={text}
            onChange={(e)=>{
                setText(e.target.value)
            }}
            required
            placeholder="search anything..."/>
            <button className="border-2 px-4 py-2 text-xl rounded-lg outline-none 
            cursor-pointer active:scale-95">
                Search
            </button>
        </form>
    </div>
  )
}

export default SearchBar