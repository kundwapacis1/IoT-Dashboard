import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";


export default function App(){
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex">
        <Navbar />
        <Dashboard />
      </div>
    </div>
  );
}