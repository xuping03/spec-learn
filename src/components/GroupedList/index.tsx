import React, { useState, useEffect, useMemo } from 'react';
import { Collapse, Table, Button, Empty } from 'antd';
import { DownOutlined, UpOutlined } from '@ant-design/icons';
import type { GroupedListProps, GroupHeaderProps } from './types';
import { formatCurrency, getGroupKey } from '@/utils/grouping';
import { SettlementTypeLabels } from '@/types/grouped';
import styles from './styles.module.css';

const { Panel } = Collapse;

/**
 * 分组标题组件
 */
const GroupHeader: React.FC<GroupHeaderProps> = ({
  productType,
  settlementType,
  count,
  totalAmount,
  onClick,
}) => {
  return (
    <div className={styles.groupHeader} onClick={onClick}>
      <div className={styles.groupTitle}>
        <span className={styles.groupType}>{productType}</span>
        <span>-</span>
        <span className={styles.groupSettlement}>
          {SettlementTypeLabels[settlementType] || settlementType}
        </span>
      </div>
      <div className={styles.groupSummary}>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>数量:</span>
          <span className={styles.summaryValue}>{count} 条</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>金额:</span>
          <span className={styles.summaryAmount}>{formatCurrency(totalAmount)}</span>
        </div>
      </div>
    </div>
  );
};

/**
 * 分组列表组件
 */
const GroupedList = <T extends Record<string, any>>({
  groups,
  columns,
  loading = false,
  defaultExpandedKeys = [],
  onExpandChange,
  onSummaryClick,
}: GroupedListProps<T>) => {
  const [activeKeys, setActiveKeys] = useState<string[]>(defaultExpandedKeys);
  const [isAllExpanded, setIsAllExpanded] = useState(false);

  // 生成所有分组的 key
  const allGroupKeys = useMemo(() => {
    return groups.map((group) => getGroupKey(group.productType, group.settlementType));
  }, [groups]);

  // 同步外部的展开状态
  useEffect(() => {
    setActiveKeys(defaultExpandedKeys);
  }, [defaultExpandedKeys]);

  // 更新全部展开状态
  useEffect(() => {
    setIsAllExpanded(activeKeys.length === allGroupKeys.length && allGroupKeys.length > 0);
  }, [activeKeys, allGroupKeys]);

  // 处理展开/收起变化
  const handleCollapseChange = (keys: string | string[]) => {
    const newKeys = Array.isArray(keys) ? keys : [keys];
    setActiveKeys(newKeys);
    onExpandChange?.(newKeys);
  };

  // 展开/收起全部
  const handleToggleAll = () => {
    const newKeys = isAllExpanded ? [] : allGroupKeys;
    setActiveKeys(newKeys);
    onExpandChange?.(newKeys);
  };

  // 处理汇总信息点击
  const handleSummaryClick = (productType: string, settlementType: string) => {
    onSummaryClick?.(productType, settlementType as any);
  };

  if (groups.length === 0) {
    return (
      <div className={styles.emptyState}>
        <Empty description="暂无数据" />
      </div>
    );
  }

  return (
    <div className={styles.groupedList}>
      <div className={styles.toolbar}>
        <Button
          type="link"
          icon={isAllExpanded ? <UpOutlined /> : <DownOutlined />}
          onClick={handleToggleAll}
        >
          {isAllExpanded ? '收起全部' : '展开全部'}
        </Button>
      </div>

      <Collapse
        activeKey={activeKeys}
        onChange={handleCollapseChange}
        bordered={false}
        className={styles.collapsePanel}
      >
        {groups.map((group) => {
          const groupKey = getGroupKey(group.productType, group.settlementType);
          return (
            <Panel
              key={groupKey}
              header={
                <GroupHeader
                  productType={group.productType}
                  settlementType={group.settlementType}
                  count={group.count}
                  totalAmount={group.totalAmount}
                  onClick={() => {
                    handleSummaryClick(group.productType, group.settlementType);
                  }}
                />
              }
            >
              <Table
                columns={columns}
                dataSource={group.items}
                loading={loading}
                rowKey={(record) => record.id || Math.random().toString()}
                pagination={{
                  pageSize: 20,
                  showSizeChanger: true,
                  showTotal: (total) => `共 ${total} 条`,
                }}
                scroll={{ x: 'max-content' }}
              />
            </Panel>
          );
        })}
      </Collapse>
    </div>
  );
};

export default GroupedList;
