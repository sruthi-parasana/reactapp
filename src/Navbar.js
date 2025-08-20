
import './Navbar.css';
export function Navbar(props) {
  return (
    <div className="nav">
    <p>{props.name} {props.age}</p>
    
    </div>
  );
}