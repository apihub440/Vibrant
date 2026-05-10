import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { CourseViewer } from './pages/CourseViewer';
import { ChannelPopup } from './components/ChannelPopup';

export default function App() {
  return (
    <Router>
      <ChannelPopup />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course/:courseId" element={<CourseViewer />} />
      </Routes>
    </Router>
  );
}
