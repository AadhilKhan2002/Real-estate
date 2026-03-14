import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import Register from './components/Register/Register';
import VerifyOtp from './components/VerifyOtp/VerifyOtp';
import Login from './components/Login/Login';
import ForgotPassword from './components/ForgotPassword/ForgotPassword';
import About from './components/About/About'
import Blogs from './components/Blogs/Blogs'
import AdminDash from './components/AdminDash/AdminDash';
import AgentDashbord from './components/AgentDashbord/AgentDashbord'
import './App.css';
import AddAgentDetails from './components/AddAgentDetails/AddAgentDetails';
import Footer from './components/Footer/Footer';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>}/>
        <Route path="/blogs" element={<Blogs/>}/>
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admindashbord" element={< AdminDash/>}/>
        <Route path="/agentdashboard" element={<AgentDashbord/>}/>
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/addagent" element={<AddAgentDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;