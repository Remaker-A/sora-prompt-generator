import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="text-center py-12">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">
        欢迎使用 Sora2 连续视频生成系统
      </h2>
      <p className="text-xl text-gray-600 mb-8">
        基于AI的智能视频生成平台，让创作更简单
      </p>

      <div className="mb-12">
        <Link
          to="/projects"
          className="inline-block bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition shadow-lg"
        >
          开始创作 →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
          <div className="text-5xl mb-4">🎬</div>
          <h3 className="text-xl font-semibold mb-2">智能Prompt构建</h3>
          <p className="text-gray-600">
            6大维度元素库 + ChatGPT优化，自动生成精准的视频生成提示词
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
          <div className="text-5xl mb-4">🎨</div>
          <h3 className="text-xl font-semibold mb-2">一致性控制</h3>
          <p className="text-gray-600">
            角色档案 + 场景档案 + 参考帧机制，保证视频高度连贯性
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
          <div className="text-5xl mb-4">✂️</div>
          <h3 className="text-xl font-semibold mb-2">智能剪辑</h3>
          <p className="text-gray-600">
            自动拼接和过渡效果，支持多种分辨率和格式导出
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-8 max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">核心功能</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          <div className="flex items-start">
            <span className="text-primary-600 mr-2">✓</span>
            <span className="text-gray-700">双模式生成（API调用 + 手动上传）</span>
          </div>
          <div className="flex items-start">
            <span className="text-primary-600 mr-2">✓</span>
            <span className="text-gray-700">角色和场景档案管理</span>
          </div>
          <div className="flex items-start">
            <span className="text-primary-600 mr-2">✓</span>
            <span className="text-gray-700">剧本编辑和自动分段</span>
          </div>
          <div className="flex items-start">
            <span className="text-primary-600 mr-2">✓</span>
            <span className="text-gray-700">视频拼接和过渡效果</span>
          </div>
          <div className="flex items-start">
            <span className="text-primary-600 mr-2">✓</span>
            <span className="text-gray-700">项目版本控制</span>
          </div>
          <div className="flex items-start">
            <span className="text-primary-600 mr-2">✓</span>
            <span className="text-gray-700">一致性自动检查</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
