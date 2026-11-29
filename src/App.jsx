import './App.css'
import { Routes, Route, Navigate } from 'react-router';
import {TestVocacional} from './pages/vocacional/TestVocacional';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/test-vocacional" replace />} />
      <Route path="/test-vocacional" element={<TestVocacional />} />
    </Routes>
  );
}
export default App;