import './App.css';
import ContainerDiv from './components/common/containerDiv/ContainerDiv';
import UserLayout from './pages/userLayout/UserLayout';
import "./style/global.css";

const App = () => {

  return (
    <ContainerDiv id={"containerApp"} className='' onClick={() => { }}>
      <UserLayout />
    </ContainerDiv>
  )
}

export default App
