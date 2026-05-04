import React,{useState,useEffect} from 'react'
import axios from 'axios'
function Profile() {
  const [ip, setIp] = useState(null); //State to hold the IP address
  const [country, setCountry] = useState(null); //State to hold geolocation
  const [region, setRegion] = useState(null); // State to hold geolocation

  const getGeoLocation =  async()=>{
    try{
        const response =  await axios.get(`${import.meta.env.VITE_LOCATION_API_KEY}`)
        setIp(response.data.ip)
        setCountry(response.data.location.country)
        setRegion(response.data.location.region)
    }
    catch(error){
        console.error("Error fetching geolocation data:", error.message);
    }
  }

   useEffect(()=>{
     getGeoLocation()
   },[])
  return (
    <div>
       <h3>IP Address{ip}</h3>
       <h3>Country{country}</h3>
       <h3>Region{region}</h3>
    </div>
  )
}

export default Profile
