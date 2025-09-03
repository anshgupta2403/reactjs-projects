import { useEffect, useState } from "react"
import Suggestions from "./suggestions";

export default function SearchAutoComplete(){

    const[loading,setLoading] = useState(false);
    const[users, setUsers] = useState([]);
    const[error,setError] = useState(null);
    const[searchParam,setSearchParam] = useState('');
    const[showDropdown,setShowDropdown] = useState(false);
    const[filteredUsers,setFilteredUsers] = useState([]);

    function handleChange(event){
        setSearchParam(event.target.value);
        const query = event.target.value.toLowerCase();
        if(query.length > 1){
            const filteredData = users && users.length ? users.filter((item) => item.toLowerCase().startsWith(query)) : [];
            setFilteredUsers(filteredData);
            setShowDropdown(true);
        }else{
            setShowDropdown(false)
        }
    }

    function handleClick(event){
        console.log(event.target.innerText);
        setShowDropdown(false);
        setSearchParam(event.target.innerText)
        setFilteredUsers([])
    }

    async function fetchListOfUsers(){
        try {
            setLoading(true);

            const res = await fetch('https://dummyjson.com/users')
            const data = await res.json();

            if(data && data.users && data.users.length){
                setUsers(data.users.map((userItem) => userItem.firstName));
                setLoading(false);
                setError(null);
            }
        } catch (error) {
            setLoading(false);
            console.log(error);
            setError(error)
        }
    }
    useEffect(() => {
        fetchListOfUsers();
    },[])

    console.log(users, filteredUsers)
    return <div className="search-autocomplete-container">
        {
            loading ? (<h1>Loading Data! Please wait</h1>) : <input name="search-users" placeholder="Search Users here..." value={searchParam} onChange={handleChange}/>
        }
        {   
            showDropdown && <Suggestions handleClick={handleClick} data={filteredUsers} />
        }
    </div>
}