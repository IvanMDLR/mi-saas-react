import './App.css';
import Sidebar from './sidebar';
import ChatArea from './ChatArea';  

function App() {
  return (
    <div className="app-container">
      {/*inyectamos la mitad izquierda de la pantalla*/}
      <Sidebar />
      {/*inyectamos la mitad derecha de la pantalla*/}
      <ChatArea />
      {/*chatarea  la mitad derecha */} 
      </div>
  )
}
export default App