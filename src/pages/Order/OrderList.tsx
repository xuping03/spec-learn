import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { message, Spin, Alert, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import GroupedList from '@/components/GroupedList';
import { getGroupedOrders } from '@/services/order';
import type { Order } from '@/types/order';
import type { GroupedData, SettlementType } from '@/types/grouped';
import { deserializeExpandState, serializeExpandState, formatCurrency } from '@/utils/grouping';

const OrderListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [groups, setGroups] = useState<GroupedData<Order>[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 从 URL 获取展开状态
  const expandParam = searchParams.get('expanded');
  const expandState = deserializeExpandState(expandParam);
  const defaultExpandedKeys = Object.keys(expandState).filter((key) => expandState[key]);

  // 订单状态映射
  const statusMap: Record<string, { text: string; color: string }> = {
    pending: { text: '待支付', color: 'gold' },
    paid: { text: '已支付', color: 'green' },
    shipped: { text: '已发货', color: 'blue' },
    completed: { text: '已完成', color: 'success' },
    cancelled: { text: '已取消', color: 'default' },
  };

  // 定义表格列
  const columns: ColumnsType<Order> = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      key: 'orderNo',
      width: 180,
      fixed: 'left',
    },
    {
      title: '订单状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const statusInfo = statusMap[status] || { text: status, color: 'default' };
        return <Tag color={statusInfo.color}>{statusInfo.text}</Tag>;
      },
    },
    {
      title: '订单金额',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 120,
      render: (amount: number) => formatCurrency(amount),
      sorter: (a, b) => a.totalAmount - b.totalAmount,
    },
    {
      title: '商品数量',
      dataIndex: 'items',
      key: 'itemCount',
      width: 100,
      render: (items: any[]) => `${items.length} 件`,
    },
    {
      title: '收货人',
      dataIndex: ['shippingAddress', 'name'],
      key: 'receiverName',
      width: 120,
    },
    {
      title: '联系电话',
      dataIndex: ['shippingAddress', 'phone'],
      key: 'receiverPhone',
      width: 130,
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (time: string) => new Date(time).toLocaleString('zh-CN'),
      sorter: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    },
    {
      title: '支付方式',
      dataIndex: 'paymentMethod',
      key: 'paymentMethod',
      width: 120,
    },
  ];

  // 加载分组数据
  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getGroupedOrders();
      setGroups(response.groups);
    } catch (err) {
      console.error('加载订单数据失败:', err);
      setError('数据加载失败,请稍后重试');
      message.error('加载订单数据失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 处理展开状态变化
  const handleExpandChange = (expandedKeys: string[]) => {
    const newExpandState: Record<string, boolean> = {};
    expandedKeys.forEach((key) => {
      newExpandState[key] = true;
    });
    const expandParam = serializeExpandState(newExpandState);
    
    if (expandParam) {
      searchParams.set('expanded', expandParam);
    } else {
      searchParams.delete('expanded');
    }
    setSearchParams(searchParams);
  };

  // 处理汇总信息点击,跳转到门店详细列表页
  const handleSummaryClick = (productType: string, settlementType: SettlementType) => {
    navigate(`/product-stores?productType=${productType}&settlementType=${settlementType}`);
  };

  if (error) {
    return (
      <div style={{ padding: '24px' }}>
        <Alert
          message="加载失败"
          description={error}
          type="error"
          showIcon
          action={
            <a onClick={loadData} style={{ cursor: 'pointer' }}>
              重试
            </a>
          }
        />
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <h1>我的订单</h1>
      
      {loading && groups.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <Spin size="large" tip="加载中..." />
        </div>
      ) : (
        <GroupedList
          groups={groups}
          columns={columns}
          loading={loading}
          defaultExpandedKeys={defaultExpandedKeys}
          onExpandChange={handleExpandChange}
          onSummaryClick={handleSummaryClick}
        />
      )}
    </div>
  );
};

export default OrderListPage;
