// 测试文件 - 检查路由是否工作
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const TestPage = () => (
  <div style={{ padding: '20px' }}>
    <h1>测试页面</h1>
    <p>如果你能看到这个页面,说明 React 和路由正常工作</p>
  </div>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <TestPage />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
