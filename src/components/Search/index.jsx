
import './style.css';
import { IoSearch } from "react-icons/io5";

function Search() {
    return (    
        <div className="search-bar flex items-center  w-full  gap-2">
            <input
                type="text"
                className="w-full rounded h-[40px] bg-gray-100 px-4 border border-gray-300 rounded-l-md focus:outline-none text-[16px]" 
                placeholder="Search for products..."
            />
            <button className="bg-primary text-white h-[40px] px-4 rounded hover:bg-red-600 transition "> 
                Search
                
            </button>
        </div>
    );
}

export default Search;