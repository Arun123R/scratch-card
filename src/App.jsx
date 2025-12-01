import ScratchCard from "./components/ScratchCard"


function App() {

  return (
    <div
      className="min-h-screen flex justify-center items-center bg-repeat"
      style={{
        backgroundImage: "url('/bg-pattern.png')",
        backgroundSize: "300px",
      }}
    >
      <ScratchCard />
    </div>


  )
}

export default App
