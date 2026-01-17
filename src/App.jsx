import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ApplicantProvider } from './context/ApplicantContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { ApplicantList } from './pages/ApplicantList';
import { ApplicantCreate } from './pages/ApplicantCreate';
import { ApplicantEdit } from './pages/ApplicantEdit';
import { CompareApplicants } from './pages/CompareApplicants';

function App() {
  return (
    <BrowserRouter>
      <ApplicantProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/applicants" element={<ApplicantList />} />
            <Route path="/applicants/new" element={<ApplicantCreate />} />
            <Route path="/applicants/:id/edit" element={<ApplicantEdit />} />
            <Route path="/compare" element={<CompareApplicants />} />
          </Route>
        </Routes>
      </ApplicantProvider>
    </BrowserRouter>
  );
}

export default App;
