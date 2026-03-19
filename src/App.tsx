import Card from "./Card"
import infos from "./TraineeData"

function App() {
  return (
    <div className="flex flex-col text-center items-center min-h-screen text-white bg-gradient-to-br from-[#023047] to-[#82337E]">
      <img src='/logo.svg' className="w-[100px]" />
      <h1 className="text-3xl sm:text-5xl font-bold p-8">Trilhas Dev Pixel</h1>
      <h3 className="ml-[50px] mr-[50px] text-base sm:text-xl">
        Para serem efetivados na Pixel, nossos trainees passam pela trilha dev, onde desenvolvem um site do zero usando React. 
        Abaixo estão alguns dos projetos entregues por eles, dá uma olhada no que estamos construindo aqui dentro!
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 p-8">
        {infos.map((trainee) => (
          <Card key={trainee.url} {...trainee} />
        ))}
      </div>

    </div>
  )
}

export default App