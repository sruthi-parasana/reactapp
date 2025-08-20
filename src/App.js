
import './App.css';
import { Header} from './Header';
import { Navbar } from './Navbar';
import { Content } from './Content';
import { Login } from './Login';
import { Registeration } from './Registeration';
import { Footer } from './Footer';

function App() {
  return (
    <div className="App" >
     <h1>hello</h1>
     <Header></Header>
     <Navbar name="sruthi" age="23"></Navbar>
     <Content></Content>
     <Login></Login>
     <Registeration></Registeration>
     <Footer></Footer>
    </div>
  );
}

export default App;
