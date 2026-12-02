import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import DejoChatbot from './components/DejoChatbot';
import ProjectInfo from './components/ProjectInfo';

import Home from './pages/Home';
import Editor from './pages/Editor';
import PipelineStudio from './pages/PipelineStudio';
import Gallery from './pages/Gallery';
import MyGallery from './pages/MyGallery';
import Community from './pages/Community';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

import './App.css';

function App() {
  const location = useLocation();
  const isEditorPage = location.pathname === '/editor';

  return (
    <>
      {!isEditorPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/pipeline" element={<PipelineStudio />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/my-gallery" element={<MyGallery />} />
        <Route path="/community" element={<Community />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

      <ProjectInfo />
      <DejoChatbot />
    </>
  );
}

export default App;