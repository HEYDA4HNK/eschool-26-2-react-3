import { useState } from 'react'
import { ScenarioPicker } from './components/ScenarioPicker'
import { SuccessScene } from './components/SuccessScene'
import { ErrorScene } from './components/ErrorScene'
import { ProfileForm } from './components/ProfileForm/ProfileForm'
import { Scene } from './types/AppTypes'
import { Scenario } from './server'
import "./App.css"

function App() {
  const [scenario, setScenario] = useState('ok' as Scenario);
  const [scene, setScene] = useState({ name: 'idle' } as Scene);

  let resScene;

  switch(scene.name)
  {
    case "idle":
      resScene = <div></div>
      break
    case "success":
      resScene = <SuccessScene data={scene.data} ></SuccessScene>
      break;
    case "error":
      resScene = <ErrorScene message={scene.message}></ErrorScene>
      break;
  }

  return (
    <div className='main-blocks'>
      <ScenarioPicker value={scenario} onChange={setScenario}></ScenarioPicker>
      <main>
        <ProfileForm scenario={scenario} onResponse={setScene}></ProfileForm>
        {resScene}
      </main>
      
    </div>
  )
}

export default App
