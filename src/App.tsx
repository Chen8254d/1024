import React from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import AccountManagement from './components/AccountManagement';

const App: React.FC = () => {
  return (
    <ConfigProvider locale={zhCN}>
      <div className="App">
        <AccountManagement />
      </div>
    </ConfigProvider>
  );
};

export default App;
