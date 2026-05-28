import { Link } from "react-router-dom"
 
const Navbar = () => {
  return (
    <div className="flex justify-between items-center py-6 px-10 bg-(--c2)">
        <Link to='/' className='font-medium text-xl'>Media Search</Link>
        <div className='flex item-center gap-5 text-lg'>
            <Link className='text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-3 py-1' to='/' >Search</Link>
            <Link className='text-base font-medium active:scale-95 bg-(--c4) text-(--c1) rounded px-3 py-1' to='/collection'> Collection</Link>
        </div>
    </div>
  )
}

export default Navbar