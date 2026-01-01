import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";

function App() {
    return (
        <div>
            <Navbar />
            <div className="layout">
                <Sidebar />
                <div className="main" />
                <Dashboard />
            </div>
        </div>
    );
}

export default App;