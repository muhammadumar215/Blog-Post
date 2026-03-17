import Login from "./Pages/Login";
import Register from  './Pages/Register';
import {Route,Routes, Navigate} from 'react-router-dom';
import Showpost from "./Pages/showpost";
import CreatePost from "./Pages/createpost";
import EditPost from "./Pages/editpost";
import GetProfile from "./Pages/profilepage";
import Sidebar from "./Pages/sidebar";
import Deletepost from "./Pages/Deleter";
import Logout from "./Pages/logout";
import ShowpostPublically from "./Pages/showPublic";
import Dashboard from './Pages/Dashboard';
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Showpost />} />
        <Route path="/register" element={<Register />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/createpost" element={<CreatePost />} />
        <Route path="/showpost" element={<Showpost />} /> 
        <Route path="/editpost/:id" element={<EditPost />} />
        <Route path="/profile" element={<GetProfile />} />
        <Route path="/sidebar" element={<Sidebar />} />
        <Route path="/deletepost" element={<Deletepost />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/ShowpostPublically" element={<ShowpostPublically />} />
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
