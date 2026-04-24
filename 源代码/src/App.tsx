import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GradeSelection from './pages/GradeSelection';
import Home from './pages/Home';
import JdTranslator from './pages/JdTranslator';
import SkillTree from './pages/SkillTree';
import MockInterview from './pages/MockInterview';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GradeSelection />} />
        <Route path="/home" element={<Home />} />
        <Route path="/home/sophomore" element={<Home grade="sophomore" />} />
        <Route path="/home/junior" element={<Home grade="junior" />} />
        <Route path="/home/senior" element={<Home grade="senior" />} />
        <Route path="/jd-translator" element={<JdTranslator />} />
        <Route path="/skill-tree" element={<SkillTree />} />
        <Route path="/mock-interview" element={<MockInterview />} />
      </Routes>
    </Router>
  );
}

export default App;