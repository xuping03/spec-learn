import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Table,
  Input,
  Button,
  Breadcrumb,
  Alert,
  Spin,
  message,
  Card,
} from 'antd';
import {
  ArrowLeftOutlined,
  SearchOutlined,
  HomeOutlined,
  ShopOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { getStoreList } from '@/services/store';
import type { StoreData, StoreListParams } from '@/types/store';
import type { SettlementType } from '@/types/grouped';
import { SettlementTypeLabels } from '@/types/grouped';
import { formatCurrency } from '@/utils/grouping';
import styles from './styles.module.css';

const ProductStoreListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // 从 URL 获取参数
  const productType = searchParams.get('productType');
  const settlementType = searchParams.get('settlementType') as SettlementType | null;
  const pageParam = searchParams.get('page');

  const [stores, setStores] = useState<StoreData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [storeCount, setStoreCount] = useState(0);
  const [totalSalesAmount, setTotalSalesAmount] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [currentPage, setCurrentPage] = useState(Number(pageParam) || 1);

  // 验证必需参数
  const missingParams = !productType || !settlementType;

  // 页面标题
  const pageTitle = useMemo(() => {
    if (!productType || !settlementType) return '商品门店列表';
    const settlementLabel = SettlementTypeLabels[settlementType] || settlementType;
    return `${productType} - ${settlementLabel}`;
  }, [productType, settlementType]);

  // 定义表格列
  const columns: ColumnsType<StoreData> = [
    {
      title: '门店名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      fixed: 'left',
    },
    {
      title: '所属区域',
      dataIndex: 'region',
      key: 'region',
      width: 150,
    },
    {
      title: '详细地址',
      dataIndex: 'address',
      key: 'address',
      ellipsis: true,
    },
    {
      title: '销售数量',
      dataIndex: 'salesCount',
      key: 'salesCount',
      width: 120,
      sorter: (a, b) => a.salesCount - b.salesCount,
    },
    {
      title: '销售金额',
      dataIndex: 'salesAmount',
      key: 'salesAmount',
      width: 150,
      render: (amount: number) => formatCurrency(amount),
      sorter: (a, b) => a.salesAmount - b.salesAmount,
      defaultSortOrder: 'descend',
    },
    {
      title: '最近销售时间',
      dataIndex: 'lastSaleTime',
      key: 'lastSaleTime',
      width: 180,
      render: (time: string) => new Date(time).toLocaleString('zh-CN'),
      sorter: (a, b) => new Date(a.lastSaleTime).getTime() - new Date(b.lastSaleTime).getTime(),
    },
  ];

  // 加载门店数据
  const loadData = async (keyword?: string, page = 1) => {
    if (missingParams) return;

    setLoading(true);
    setError(null);

    try {
      const params: StoreListParams = {
        productType: productType!,
        settlementType: settlementType!,
        keyword,
        sortBy: 'salesAmount',
        sortOrder: 'desc',
        page,
        pageSize: 20,
      };

      const response = await getStoreList(params);
      setStores(response.data);
      setTotal(response.total);
      setStoreCount(response.storeCount);
      setTotalSalesAmount(response.totalSalesAmount);
      setCurrentPage(page);

      // 更新 URL 的 page 参数
      if (page > 1) {
        searchParams.set('page', String(page));
      } else {
        searchParams.delete('page');
      }
      setSearchParams(searchParams);
    } catch (err) {
      console.error('加载门店数据失败:', err);
      setError('数据加载失败,请稍后重试');
      message.error('加载门店数据失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!missingParams) {
      loadData(undefined, currentPage);
    }
  }, [productType, settlementType]);

  // 处理搜索
  const handleSearch = (value: string) => {
    setSearchKeyword(value);
    loadData(value, 1);
  };

  // 处理分页变化
  const handlePageChange = (page: number) => {
    loadData(searchKeyword, page);
  };

  // 返回上一页
  const handleGoBack = () => {
    navigate(-1);
  };

  // 如果缺少必需参数,显示错误提示
  if (missingParams) {
    return (
      <div className={styles.storeListPage}>
        <Alert
          message="参数错误"
          description="缺少筛选条件,无法加载数据。请从商品列表或订单列表页进入。"
          type="warning"
          showIcon
          action={
            <Button type="primary" onClick={() => navigate('/products')}>
              返回商品列表
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className={styles.storeListPage}>
      {/* 面包屑导航 */}
      <div className={styles.breadcrumb}>
        <Breadcrumb
          items={[
            {
              href: '/',
              title: <HomeOutlined />,
            },
            {
              href: '/products',
              title: '商品列表',
            },
            {
              title: pageTitle,
            },
          ]}
        />
      </div>

      {/* 页面标题 */}
      <div className={styles.titleBar}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={handleGoBack}
          className={styles.backButton}
        >
          返回
        </Button>
        <h1 className={styles.pageTitle}>{pageTitle}</h1>
      </div>

      {/* 汇总卡片 */}
      <div className={styles.summaryCards}>
        <Card className={styles.summaryCard}>
          <div className={styles.cardLabel}>门店总数</div>
          <div className={styles.cardValue}>
            <ShopOutlined style={{ marginRight: 8 }} />
            {storeCount} 家
          </div>
        </Card>
        <Card className={styles.summaryCard}>
          <div className={styles.cardLabel}>销售总金额</div>
          <div className={`${styles.cardValue} ${styles.cardValueAmount}`}>
            {formatCurrency(totalSalesAmount)}
          </div>
        </Card>
      </div>

      {/* 错误提示 */}
      {error && (
        <Alert
          message="加载失败"
          description={error}
          type="error"
          showIcon
          closable
          style={{ marginBottom: 16 }}
          action={
            <Button size="small" onClick={() => loadData(searchKeyword, currentPage)}>
              重试
            </Button>
          }
        />
      )}

      {/* 工具栏 */}
      <div className={styles.toolbar}>
        <Input.Search
          placeholder="搜索门店名称"
          allowClear
          enterButton={<SearchOutlined />}
          onSearch={handleSearch}
          className={styles.searchBox}
        />
      </div>

      {/* 数据表格 */}
      {loading && stores.length === 0 ? (
        <div className={styles.loadingContainer}>
          <Spin size="large" tip="加载中..." />
        </div>
      ) : (
        <Table
          columns={columns}
          dataSource={stores}
          loading={loading}
          rowKey="id"
          pagination={{
            current: currentPage,
            pageSize: 20,
            total,
            showSizeChanger: false,
            showTotal: (total) => `共 ${total} 条`,
            onChange: handlePageChange,
          }}
          scroll={{ x: 'max-content' }}
        />
      )}
    </div>
  );
};

export default ProductStoreListPage;
