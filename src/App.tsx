import { Route, Routes } from 'react-router-dom'
import LanguageRoute, { RootRedirect } from './components/layout/LanguageRoute'
import AboutPage from './pages/AboutPage'
import AdmissionPage from './pages/AdmissionPage'
import CareersPage from './pages/CareersPage'
import ContactsPage from './pages/ContactsPage'
import CurriculumPage from './pages/CurriculumPage'
import HomePage from './pages/HomePage'
import NewsDetailsPage from './pages/NewsDetailsPage'
import NewsPage from './pages/NewsPage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import ProjectsPage from './pages/ProjectsPage'
import TeachersPage from './pages/TeachersPage'
import TechnologiesPage from './pages/TechnologiesPage'

export default function App() {
  return (
    <Routes>
      <Route index element={<RootRedirect />} />
      <Route path=":lang" element={<LanguageRoute />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="curriculum" element={<CurriculumPage />} />
        <Route path="technologies" element={<TechnologiesPage />} />
        <Route path="teachers" element={<TeachersPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:id" element={<ProjectDetailsPage />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="news/:id" element={<NewsDetailsPage />} />
        <Route path="admission" element={<AdmissionPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
