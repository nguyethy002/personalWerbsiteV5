import { Header } from "./component";
import { Dashboard, Home, Project, BlogList, CreatePost, BlogPost, YouTube, Gallery, KyotoAdventure, TokyoAdventure, VanGoghAdventure, Prints } from "./component";
import { initializeIconList } from "./utils/iconInitializer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/main/theme.sass";
import "./styles/main/App.sass";

initializeIconList();

function App() {
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  return (
    <Router>
      <div className="app-container">
        <div className="app">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/project" element={<Project />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/adventure" element={<Gallery />} />
            <Route path="/adventure/kyoto" element={<KyotoAdventure />} />
            <Route path="/adventure/tokyo" element={<TokyoAdventure />} />
            <Route path="/adventure/vangogh" element={<VanGoghAdventure />} />
            <Route path="/prints" element={<Prints />} />
            <Route path="/youtube" element={<YouTube />} />
            {isDevelopment && <Route path="/admin/create" element={<CreatePost />} />}
          </Routes>
        </div>
        <Header />
      </div>
    </Router>
  );
}

export default App;
