import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { message, Spin, Alert } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import GroupedList from '@/components/GroupedList';
import { getGroupedProducts } from '@/services/product';
import type { Product } from '@/types/product';
import type { GroupedData, SettlementType } from '@/types/grouped';
import { deserializeExpandState, serializeExpandState } from '@/utils/grouping';
import { formatCurrency } from '@/utils/grouping';

const ProductListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [groups, setGroups] = useState<GroupedData<Product>[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 从 URL 获取展开状态
  const expandParam = searchParams.get('expanded');
  const expandState = deserializeExpandState(expandParam);
  const defaultExpandedKeys = Object.keys(expandState).filter((key) => expandState[key]);

  // 定义表格列
  const columns: ColumnsType<Product> = [
    {
      title: '商品名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      fixed: 'left',
    },
    {
      title: '商品分类',
      dataIndex: 'category',
      key: 'category',
      width: 120,
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price: number) => formatCurrency(price),
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: '库存',
      dataIndex: 'stock',
      key: 'stock',
      width: 100,
      sorter: (a, b) => a.stock - b.stock,
    },
    {
      title: '销量',
      dataIndex: 'sales',
      key: 'sales',
      width: 100,
      sorter: (a, b) => a.sales - b.sales,
    },
    {
      title: '评分',
      dataIndex: 'rating',
      key: 'rating',
      width: 100,
      render: (rating: number) => `${rating.toFixed(1)} 分`,
      sorter: (a, b) => a.rating - b.rating,
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
  ];

  // 加载分组数据
  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getGroupedProducts();
      setGroups(response.groups);
    } catch (err) {
      console.error('加载商品数据失败:', err);
      setError('数据加载失败,请稍后重试');
      message.error('加载商品数据失败');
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
      <h1>商品列表</h1>
      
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

export default ProductListPage;
