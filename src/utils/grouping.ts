import type { GroupedData, GroupExpandState, SettlementType } from '@/types/grouped';

/**
 * 按指定字段对数据进行分组
 * @param data 原始数据数组
 * @param primaryField 一级分组字段名
 * @param secondaryField 二级分组字段名
 * @param amountField 金额字段名
 * @returns 分组后的数据数组
 */
export function groupDataByFields<T extends Record<string, any>>(
  data: T[],
  primaryField: string,
  secondaryField: string,
  amountField: string
): GroupedData<T>[] {
  const groupMap = new Map<string, GroupedData<T>>();

  data.forEach((item) => {
    const primaryValue = item[primaryField] || 'unknown';
    const secondaryValue = item[secondaryField] || 'other';
    const key = `${primaryValue}-${secondaryValue}`;

    if (!groupMap.has(key)) {
      groupMap.set(key, {
        productType: primaryValue,
        settlementType: secondaryValue as SettlementType,
        count: 0,
        totalAmount: 0,
        items: [],
      });
    }

    const group = groupMap.get(key)!;
    group.count += 1;
    group.totalAmount += Number(item[amountField]) || 0;
    group.items.push(item);
  });

  return Array.from(groupMap.values());
}

/**
 * 计算分组汇总信息
 * @param items 数据项数组
 * @param amountField 金额字段名
 * @returns 汇总信息
 */
export function calculateGroupSummary<T extends Record<string, any>>(
  items: T[],
  amountField: string
): { count: number; totalAmount: number } {
  const count = items.length;
  const totalAmount = items.reduce((sum, item) => {
    return sum + (Number(item[amountField]) || 0);
  }, 0);

  return { count, totalAmount };
}

/**
 * 格式化金额为货币格式
 * @param amount 金额数值
 * @param currency 货币符号,默认为 "¥"
 * @returns 格式化后的金额字符串,例如 "¥125,000.00"
 */
export function formatCurrency(amount: number, currency = '¥'): string {
  return `${currency}${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

/**
 * 生成分组唯一标识
 * @param productType 商品类型
 * @param settlementType 结算单类型
 * @returns 分组唯一标识,例如 "electronics-retail"
 */
export function getGroupKey(productType: string, settlementType: SettlementType): string {
  return `${productType}-${settlementType}`;
}

/**
 * 将分组展开状态序列化为 URL 参数字符串
 * @param expandState 展开状态对象
 * @returns URL 参数值,例如 "group1,group2,group3"
 */
export function serializeExpandState(expandState: GroupExpandState): string {
  const expandedKeys = Object.keys(expandState).filter((key) => expandState[key]);
  return expandedKeys.join(',');
}

/**
 * 从 URL 参数字符串反序列化分组展开状态
 * @param expandParam URL 参数值,例如 "group1,group2,group3"
 * @returns 展开状态对象
 */
export function deserializeExpandState(expandParam: string | null): GroupExpandState {
  if (!expandParam) {
    return {};
  }

  const expandedKeys = expandParam.split(',').filter(Boolean);
  const expandState: GroupExpandState = {};
  expandedKeys.forEach((key) => {
    expandState[key] = true;
  });

  return expandState;
}

/**
 * 切换所有分组的展开/收起状态
 * @param groups 分组数据数组
 * @param expandAll 是否全部展开
 * @returns 新的展开状态对象
 */
export function toggleAllGroups<T>(
  groups: GroupedData<T>[],
  expandAll: boolean
): GroupExpandState {
  const expandState: GroupExpandState = {};
  groups.forEach((group) => {
    const key = getGroupKey(group.productType, group.settlementType);
    expandState[key] = expandAll;
  });
  return expandState;
}
