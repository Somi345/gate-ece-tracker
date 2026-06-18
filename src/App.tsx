import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import SubjectTracker from "./pages/SubjectTracker";
import PYQZone from "./pages/PYQZone";
import FormulaBook from "./pages/FormulaBook";
import MockAnalysis from "./pages/MockAnalysis";
import MistakeNotebook from "./pages/MistakeNotebook";
import RevisionTracker from "./pages/RevisionTracker";

function App() {
  return (
    <StoreProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/subject/:subjectId" element={<SubjectTracker />} />
            <Route path="/pyq" element={<PYQZone />} />
            <Route path="/formula" element={<FormulaBook />} />
            <Route path="/mock" element={<MockAnalysis />} />
            <Route path="/mistakes" element={<MistakeNotebook />} />
            <Route path="/revision" element={<RevisionTracker />} />
          </Routes>
        </Layout>
      </Router>
    </StoreProvider>
  );
}

export default App;
