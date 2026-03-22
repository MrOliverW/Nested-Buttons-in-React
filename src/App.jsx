// App.jsx
import NestedButtons from './NestedButtons';

function App() {
  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1>Event Propagation Lab</h1>
      <p>Test the difference between clicking the box and clicking the button.</p>
      
      <NestedButtons />
    </div>
  );
}

export default App;