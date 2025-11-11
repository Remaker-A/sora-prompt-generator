import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProjectStore } from '../stores/projectStore';
import projectService from '../services/projectService';

function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { currentProject, loading, error, setCurrentProject, setLoading, setError } =
    useProjectStore();

  useEffect(() => {
    if (id) {
      loadProject(id);
    }
  }, [id]);

  const loadProject = async (projectId: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await projectService.getProject(projectId);
      setCurrentProject(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error?.message || '加载项目失败');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">加载中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">{error}</p>
        <Link to="/projects" className="mt-2 text-primary-600 hover:text-primary-800 underline">
          返回项目列表
        </Link>
      </div>
    );
  }

  if (!currentProject) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">项目不存在</p>
        <Link to="/projects" className="mt-2 text-primary-600 hover:text-primary-800 underline">
          返回项目列表
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* 面包屑导航 */}
      <nav className="mb-6 text-sm">
        <Link to="/projects" className="text-primary-600 hover:text-primary-800">
          项目
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-gray-600">{currentProject.name}</span>
      </nav>

      {/* 项目头部 */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentProject.name}</h1>
            {currentProject.description && (
              <p className="text-gray-600">{currentProject.description}</p>
            )}
          </div>
          <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition">
            编辑项目
          </button>
        </div>

        <div className="mt-4 flex gap-4 text-sm text-gray-600">
          <div>
            <span className="font-semibold">创建时间：</span>
            {new Date(currentProject.createdAt).toLocaleString()}
          </div>
          <div>
            <span className="font-semibold">更新时间：</span>
            {new Date(currentProject.updatedAt).toLocaleString()}
          </div>
        </div>
      </div>

      {/* 项目内容区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 侧边栏 */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-4">
            <h2 className="text-lg font-semibold mb-4">项目导航</h2>
            <nav className="space-y-2">
              <Link
                to={`/projects/${id}/characters`}
                className="block px-4 py-2 rounded hover:bg-gray-100 transition"
              >
                👤 角色管理
              </Link>
              <Link
                to={`/projects/${id}/scenes`}
                className="block px-4 py-2 rounded hover:bg-gray-100 transition"
              >
                🎬 场景管理
              </Link>
              <Link
                to={`/projects/${id}/script`}
                className="block px-4 py-2 rounded hover:bg-gray-100 transition"
              >
                📝 剧本编辑
              </Link>
              <Link
                to={`/projects/${id}/generation`}
                className="block px-4 py-2 rounded hover:bg-gray-100 transition"
              >
                🎥 视频生成
              </Link>
              <Link
                to={`/projects/${id}/timeline`}
                className="block px-4 py-2 rounded hover:bg-gray-100 transition"
              >
                ✂️ 时间轴编辑
              </Link>
            </nav>
          </div>
        </div>

        {/* 主内容区 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">项目概览</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-primary-600">
                  {currentProject.metadata?.totalSegments || 0}
                </div>
                <div className="text-sm text-gray-600 mt-1">总片段数</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">
                  {currentProject.metadata?.completedSegments || 0}
                </div>
                <div className="text-sm text-gray-600 mt-1">已完成</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">
                  {currentProject.metadata?.totalDuration || 0}s
                </div>
                <div className="text-sm text-gray-600 mt-1">总时长</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">
                  {((currentProject.metadata?.storageUsed || 0) / 1024 / 1024).toFixed(1)}MB
                </div>
                <div className="text-sm text-gray-600 mt-1">存储使用</div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">快速操作</h3>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to={`/projects/${id}/characters`}
                  className="bg-primary-50 text-primary-700 px-4 py-3 rounded-lg hover:bg-primary-100 transition text-center"
                >
                  添加角色
                </Link>
                <Link
                  to={`/projects/${id}/scenes`}
                  className="bg-primary-50 text-primary-700 px-4 py-3 rounded-lg hover:bg-primary-100 transition text-center"
                >
                  添加场景
                </Link>
                <Link
                  to={`/projects/${id}/script`}
                  className="bg-primary-50 text-primary-700 px-4 py-3 rounded-lg hover:bg-primary-100 transition text-center"
                >
                  编写剧本
                </Link>
                <Link
                  to={`/projects/${id}/generation`}
                  className="bg-primary-50 text-primary-700 px-4 py-3 rounded-lg hover:bg-primary-100 transition text-center"
                >
                  开始生成
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetailPage;
