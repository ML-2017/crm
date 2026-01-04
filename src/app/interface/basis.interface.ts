/**
 * 请求数据接口
 */
export interface ResponseData {
  code: 0 | 1 | 10001 | 10002;
  data: any;
  msg: string;
  url?: any;
  [key: string]: any;
}

/**
 * 请求数据接口
 */
export interface ResponseListData {
  code?: 0 | 1 | 1001 | 1002;
  count?: number;
  data?: any[];
  msg?: string;
}

/**
 * 面板目标金额完成情况接口
 */
 export interface ResponseTargetListData {
  code?: 0 | 1 | 1001 | 1002;
  count?: number;
  data?: any[];
  msg?: string;
  actual_total_money?: number;
  target_total_money?: number;
}

/**
 * 面板重点产品销量占比
 */
export interface ResponseMajorListData {
  code?: 0 | 1 | 1001 | 1002;
  count?: number;
  data?: any;
  msg?: string;
}

/**
 * 下拉选择框接口
 */
export interface SelectOption {
  label: string;
  value: string;
}

/**
 * 图标
 */
export interface Icon {
  /** 类型 */
  type: string;
  /** 风格 */
  theme: string;
  /** 文本, 可选 */
  text?: string;
  /** 描述, 可选 */
  desc?: string;
}

/** settingMenu */
export interface SettingMenu {
  label: String;
  value: String;
  checked?: Boolean;
}

/** 分页 */
export interface PageParam {
  /** 页码 */
  pi?: number;
  /** 每页大小 */
  ps?: number;
  /** 排序 id.descend(descend倒序排列、ascend顺序排列) */
  _sort?: string;
}

/**大数据格式化 */
export interface UnitInterface {
  /**最小值 */
  min: number;
  /**单位 */
  unit: string;
  /**单位中文 */
  unitI18n: string;
  /** 位 10的 scale 次幂*/
  scale: number;
  /**精度 保留小数位数*/
  prec?: number;
}
