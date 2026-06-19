import { useEffect, useState } from "react";

interface Product {
 name: string
 url: string
}

function Lista() {

 type Loading = "Ładowanie" | "Błąd" | "Sukces"

  const [pokemony,setpokemony] = useState<Product[]>([])
  const [pokefiltr,setpokefiltr] = useState("")
  const [status,setstatus] = useState<Loading>("Ładowanie")
  
  


    useEffect(() => {

      let active = true
            let controller = new AbortController()

    async  function Pokemony() {

try {

        const dane = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=10`, {signal: controller.signal})

        const rozpakuj = await dane.json()
        console.log(rozpakuj)

      if(active) {
      setpokemony(rozpakuj.results)
       setstatus("Sukces")
      }

    } catch(error) {
      if((error as Error).name !== "AbortError") {
        alert("Nastąpił poważny błąd")
        setstatus("Błąd")
     
   }
  
  
  }


      }

      Pokemony()


return () => {
  active = false
  controller.abort()
}


    },[])



return (
  
  <div >


{status === "Ładowanie" && (



<>
<p>Ładowanie danych</p>
<AppLoader/>
</>
)
}

{status === "Błąd" && <p style={{color: 'red'}}>Nastąpił poważny błąd</p>}

{status === "Sukces" && (
<>
    <ol>
{pokemony.map((pokemonyy,index) => (
<li key={index}>{pokemonyy.name}</li>
))}
</ol></>
)

}


  </div>




)



}


function AppLoader() {
  return(
    <div>
      <div className="spinner" style={{
        width: '40px',
        height: '40px',
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #3498db',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}></div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

function App() {
  return <Lista/>
}

export default App;