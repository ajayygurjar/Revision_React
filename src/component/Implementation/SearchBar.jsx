import { useEffect, useState } from "react";
import axios from "axios";



export const SearchBar = () => {
  const [query, setQuery] = useState("");

  const [users,setUser]=useState([]);

  //Static SearchBar
  // const fruits = [
  //   { id: 1, name: "Apple", color: "Red" },
  //   { id: 2, name: "Banana", color: "Yellow" },
  //   { id: 3, name: "Orange", color: "Orange" },
  //   { id: 4, name: "Grapes", color: "Purple" },
  //   { id: 5, name: "Mango", color: "Orange" },
  //   { id: 6, name: "Blueberry", color: "Blue" },
  //   { id: 7, name: "Pineapple", color: "Brown" },
  //   { id: 8, name: "Strawberry", color: "Red" },
  //   { id: 9, name: "Kiwi", color: "Green" },
  //   { id: 10, name: "Watermelon", color: "Green/Red" }
  // ];

  // const filteredList=fruits.filter((fruit)=>{
  // return fruit.name.toLowerCase().includes(query.toLowerCase())
  // })




  useEffect(()=>{
  const fetchData=async()=>{
    try {
    
        await axios.get(`https://dummyjson.com/users`)
    .then((res)=>setUser(res.data.users))

    } catch (error) {
        console.error(`Error fetching users`,error)
    }

      }
fetchData();

  },[])


  const filteredList=users.filter((user)=>{
    return user.firstName.toLowerCase().includes(query.toLowerCase());
  })

  return (
    <>
      <label>
        Search Bar:
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>

      <ul>
        {filteredList.map((i) => (
          <li key={i.id}>{i.firstName}</li>
        ))}
      </ul>
    </>
  );
};
