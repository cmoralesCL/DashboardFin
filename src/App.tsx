// React import removed as it is not needed with react-jsx transform
import { DataProvider } from './context/DataContext';
import { Dashboard } from './Dashboard';

function App() {
  return (
    <DataProvider>
      <Dashboard />
    </DataProvider>
  );
}

export default App;
