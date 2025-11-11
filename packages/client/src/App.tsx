import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import { Loading } from './components/common/Loading';

// 懒加载 Prompt Builder 页面
const EnhancedPromptBuilderPage = lazy(() => import('./pages/EnhancedPromptBuilderPage'));

function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<Loading fullscreen tip="加载中..." />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/prompt-builder" element={<EnhancedPromptBuilderPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
