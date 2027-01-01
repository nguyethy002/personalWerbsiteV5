import { Header } from "./component";
import { Dashboard, Home, Project, BlogList, CreatePost, BlogPost, YouTube, Gallery, KyotoAdventure, TokyoAdventure, VanGoghAdventure, PrinceAdventure, KoreaAdventure, Prints, TeaNotebook, Books, Records, Singing, PageChange, NotFound } from "./component";
import { initializeIconList } from "./utils/iconInitializer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/main/theme.sass";
import "./styles/main/App.sass";

initializeIconList();

function App() {
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  return (
    <Router>
      <PageChange />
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
            <Route path="/adventure/prince" element={<PrinceAdventure />} />
            <Route path="/adventure/korea" element={<KoreaAdventure />} />
            <Route path="/prints" element={<Prints />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/notebook" element={<TeaNotebook />} />
            <Route path="/books/records" element={<Records />} />
            <Route path="/books/singing" element={<Singing />} />
            <Route path="/youtube" element={<YouTube />} />
            <Route path="*" element={<NotFound />} />
            {isDevelopment && <Route path="/admin/create" element={<CreatePost />} />}
          </Routes>
        </div>
        <Header />
      </div>
    </Router>
  );
}

export default App;
