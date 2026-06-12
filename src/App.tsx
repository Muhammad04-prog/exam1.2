import { useDispatch } from "react-redux"
import { Searchuser } from "./reducer/todoslice"
import { AddDialog } from "./components/shared/AddDialog"
import { Tables } from "./components/shared/Tables"
import { Input } from "./components/ui/input"

const App = () => {
  const dispatch = useDispatch()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Users</h1>
        </div>
        <div className="flex items-center gap-3">
          <Input 
            onChange={(e) => dispatch(Searchuser(e?.target?.value))} 
            className="w-64 bg-background" 
            type="search" 
            placeholder="Search users..." 
          />
          <AddDialog />
        </div>
      </div>
      <div className="border border-border bg-card rounded-xl shadow-xs overflow-hidden">
        <Tables />
      </div>
    </div>
  )
}

export default App