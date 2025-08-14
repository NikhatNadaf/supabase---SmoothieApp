import SmoothieCard from "../components/SmoothieCrad"
import supabase from "../config/supabaseClient"
import { useState,useEffect } from "react"
const Home = () => {
  const [fetchError,setFetchError] = useState(null)
  const [fetchData,setFetchData] = useState(null)

  useEffect(() =>{
    const fetchSmoothies = async () =>{
      const {data,error} = await supabase.from("Smoothies").select()

      if(error)
      {
        setFetchError("No Smoothies find")
      }
      else{
        setFetchData(data)
      }
    }
    fetchSmoothies()
  },[])

  return (
    <div className="page home">
      <h2>Home</h2>
      {fetchError && (<p>{fetchError}</p>)}

      {fetchData && (
        <div className="smoothies">
          <div className="smoothie-grid">
            {fetchData.map(data => (
            <SmoothieCard key={data.id} smoothie={data}/>
          ))}
          </div>

        </div>
      )}
    </div>
  )

}

export default Home