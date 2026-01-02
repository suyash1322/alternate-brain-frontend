import './App.css'
import { Button } from './components/ui/button.tsx'
import { PlusIcon } from './icons/PlusIcon.tsx'

function App() {
  return (
    <div>
      <Button startIcon={<PlusIcon />} size = "sm"variant="primary" text="share" />
      <Button size = "lg"variant="secondary" text="Add Content" />
    </div>
  )
}

export default App