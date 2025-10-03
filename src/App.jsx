import { ConfigProvider, App as AntApp } from 'antd'
import AppRoutes from './routes/routes.jsx'

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
          colorBgBase: '#ffffff',
        },
        cssVar: true,
        hashed: false,
      }}
    >
      <AntApp style={{ backgroundColor: '#ffffff' }}>
        <AppRoutes />
      </AntApp>
    </ConfigProvider>
  )
}

export default App
