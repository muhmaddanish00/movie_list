'use client'
import searchIcon from '../../public/search.svg'
import Image from 'next/image';

function Search({search,setSearchI}) {
    
    
  return (
    <div className=' rounded-lg p-2 space-x-2 md:w-md min-w-[250px] flex items-center  mt-6 bg-gray-100 '>

      

        
        <Image src={searchIcon}  alt='search-icon' height={20} width={20}/>
        <input type="text"
        placeholder='Find all the movies here...'
        value={search}
        onChange={(e) => setSearchI(e.target.value)}
        className='w-full p-1'
         />
      


      
    </div>
  )
}

export default Search
