import './App.css';
import NotesApp from './components/NotesApp';
import "./components/NotesApp.css"

function App() {
  return (
    <div className="App">
      <div className="app-container">
        <h1 className="app-title">Notes App</h1>
        <NotesApp />
      </div>
    </div>
  );
}

export default App;
