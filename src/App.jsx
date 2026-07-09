import "./App.css";
import AddBook from "./components/AddBook";
import SearchBook from "./components/SearchBook";
import DeleteBook from "./components/DeleteBook";
import ViewBook from "./components/ViewBook";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AddBook />} />
          <Route path="/delete" element={<DeleteBook />} />
          <Route path="/search" element={<SearchBook />} />
          <Route path="/view" element={<ViewBook />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;