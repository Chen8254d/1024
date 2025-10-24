import React, { useState } from 'react';
import {
  Table,
  Button,
  Input,
  Select,
  Checkbox,
  Switch,
  Space,
  Alert,
  Typography,
  Tooltip,
  Pagination,
  Row,
  Col,
  Card
} from 'antd';
import {
  SearchOutlined,
  MoreOutlined,
  QuestionCircleOutlined,
  EditOutlined,
  PlusOutlined,
  MinusOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './AccountManagement.css';

const { Title, Text } = Typography;
const { Option } = Select;

interface AccountData {
  key: string;
  accountInfo: string;
  subAccountCount: number;
  balance: number;
  promotionPlans: number;
  creativePermission: boolean;
  transferPermission: boolean;
  rechargePermission: boolean;
  conflictStatus: string;
  storeCount: number;
}

const AccountManagement: React.FC = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const [accountNameFilter, setAccountNameFilter] = useState('账号名称');

  // 模拟数据
  const data: AccountData[] = [
    {
      key: '1',
      accountInfo: 'waimai_ad_test_310_2',
      subAccountCount: 0,
      balance: 1123456,
      promotionPlans: 5,
      creativePermission: true,
      transferPermission: true,
      rechargePermission: true,
      conflictStatus: '可同时绑定',
      storeCount: 23
    },
    {
      key: '2',
      accountInfo: 'waimai_ad_test_310_3',
      subAccountCount: 0,
      balance: 1123456,
      promotionPlans: 24,
      creativePermission: true,
      transferPermission: true,
      rechargePermission: true,
      conflictStatus: '不可同时绑定',
      storeCount: 10
    },
    {
      key: '3',
      accountInfo: 'waimai_ad_test_310_4',
      subAccountCount: 0,
      balance: 1123456,
      promotionPlans: 16,
      creativePermission: true,
      transferPermission: true,
      rechargePermission: true,
      conflictStatus: '可同时绑定',
      storeCount: 68
    }
  ];

  const columns: ColumnsType<AccountData> = [
    {
      title: '',
      dataIndex: 'checkbox',
      width: 50,
      render: () => <Checkbox />
    },
    {
      title: '子账号信息',
      dataIndex: 'accountInfo',
      width: 200,
      render: (text) => (
        <div>
          <div>{text}</div>
          <Button type="link" size="small" icon={<MoreOutlined />}>
            更多
          </Button>
        </div>
      )
    },
    {
      title: '下级子账号',
      dataIndex: 'subAccountCount',
      width: 120,
      render: (count) => (
        <Space>
          <span>{count}</span>
          <Button type="text" size="small" icon={<MoreOutlined />} />
        </Space>
      )
    },
    {
      title: '账号余额(元)',
      dataIndex: 'balance',
      width: 150,
      render: (balance) => balance.toLocaleString()
    },
    {
      title: '推广计划',
      dataIndex: 'promotionPlans',
      width: 120,
      render: (count) => (
        <Space>
          <span>{count}</span>
          <Button type="text" size="small" icon={<MoreOutlined />} />
        </Space>
      )
    },
    {
      title: '创意新建权限',
      dataIndex: 'creativePermission',
      width: 130,
      render: (permission) => <Switch checked={permission} />
    },
    {
      title: '资金转移权限',
      dataIndex: 'transferPermission',
      width: 130,
      render: (permission) => <Switch checked={permission} />
    },
    {
      title: '账户充值权限',
      dataIndex: 'rechargePermission',
      width: 130,
      render: (permission) => <Switch checked={permission} />
    },
    {
      title: (
        <Space>
          推广账号冲突
          <Tooltip title="推广账号冲突说明">
            <QuestionCircleOutlined />
          </Tooltip>
        </Space>
      ),
      dataIndex: 'conflictStatus',
      width: 150,
      render: (status) => (
        <div>
          <div>{status}</div>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {status === '可同时绑定' ? '允许子账号操作' : '禁止子账号操作'}
          </Text>
        </div>
      )
    },
    {
      title: '可推广门店',
      dataIndex: 'storeCount',
      width: 120,
      render: (count) => (
        <Space direction="vertical" size={0}>
          <Button type="link" size="small" icon={<EditOutlined />}>
            {count}
          </Button>
        </Space>
      )
    },
    {
      title: '门店操作',
      key: 'actions',
      width: 150,
      render: () => (
        <Space>
          <Button type="link" size="small" icon={<PlusOutlined />}>
            绑定
          </Button>
          <Button type="link" size="small" icon={<MinusOutlined />}>
            解绑
          </Button>
        </Space>
      )
    }
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    }
  };

  return (
    <div className="account-management">
      <Card>
        {/* 页面头部 */}
        <Row justify="space-between" align="middle" style={{ marginBottom: '24px' }}>
          <Col>
            <Title level={3} style={{ margin: 0 }}>子账号管理</Title>
          </Col>
          <Col>
            <Space>
              <Select
                defaultValue="批量分配门店"
                style={{ width: 150 }}
                suffixIcon={<MoreOutlined />}
              >
                <Option value="批量分配门店">批量分配门店</Option>
              </Select>
              <Button type="primary" style={{ background: '#333', borderColor: '#333' }}>
                设置权限规则
              </Button>
            </Space>
          </Col>
        </Row>

        {/* 提示信息 */}
        <Alert
          message={
            <Space>
              <Text>3/6个子账号已开通：美团营销平台的使用权限</Text>
              <Text type="secondary">以下各项管理仅对已开通使用权限的子账号生效</Text>
            </Space>
          }
          type="info"
          showIcon={false}
          style={{ marginBottom: '16px', background: '#f6f6f6', border: 'none' }}
          action={
            <Button type="link" size="small">
              开通更多账号 →
            </Button>
          }
        />

        {/* 子账号说明 */}
        <div style={{ marginBottom: '16px' }}>
          <Text>
            以下是 <Text strong>waimai_ad_test_310</Text> 的子账号
          </Text>
        </div>

        {/* 搜索筛选区域 */}
        <Row gutter={16} style={{ marginBottom: '16px' }}>
          <Col>
            <Select
              value={accountNameFilter}
              onChange={setAccountNameFilter}
              style={{ width: 120 }}
            >
              <Option value="账号名称">账号名称</Option>
            </Select>
          </Col>
          <Col flex="auto">
            <Input
              placeholder="请输入账号名称"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              suffix={<SearchOutlined />}
              style={{ maxWidth: 300 }}
            />
          </Col>
          <Col>
            <Button>批量设置权限</Button>
          </Col>
        </Row>

        {/* 数据表格 */}
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={data}
          pagination={false}
          size="middle"
          scroll={{ x: 1400 }}
        />

        {/* 分页器 */}
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <Pagination
            current={1}
            total={1}
            showSizeChanger={false}
            style={{ display: 'inline-block' }}
          />
        </div>
      </Card>
    </div>
  );
};

export default AccountManagement;
