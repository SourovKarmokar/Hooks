import './App.css'
import GitHubProfile from './components/GitHubProfile'
import FindUser from './components/transition/FindUser'
import IdForm from './components/UseId/IdForm'
import { users } from './components/transition/fakeuser'

function App() {
  

  return (
    <>
    {/* <GitHubProfile/> */}
    {/* <IdForm/> */}
    <FindUser users={users} />
    </>
  )
}

export default App
