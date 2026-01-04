/** 目标金额 */
export interface DepartTarget {
  /** 目标金额总值*/
  target_total_money: number;
  /** 实际金额总值*/
  actual_total_money: number;
  /** 部门实际销售金额 */
  depart_data: DepartData[];
}

/** 目标金额->部门数据 */
export interface DepartData {
  /** 部门名称*/
  name: string;
  /** 部门实际销售金额 */
  sales_money_actual: string | number;
  /** 部门目标金额 */
  sales_money_target: string | number;
  /** 比率 */
  rate: string;
}

/** 销售排行 */
export interface MoneyRank {
  /** 部门名称*/
  name: string;
  /** 部门实际销售金额 */
  sales_money: number;
}

/** 地图终端表单 */
export interface AreaCodeAndTypeForm {
  /** 行政区划代码*/
  area_code: string | number;
  /** 终端大类id集合 2,3,4 就是医院,零售，基层*/
  type_ids?: string;
  // 时间类型
  time_type: string | number;
  // mapWH: any;
}

/** 区域终端数据表单 */
export interface TerminalStatForm {
  /** 终端大类id 集合  2,3,4 就是医院,零售，基层*/
  type_ids?: string;
  /** 行政区划代码*/
  area_code: string | number;
  /** 1 中心驾驶舱 不限部门与产品;2 公司重点产品 只限公司产品;3部门产品 只限部门;4部门重点产品 只限部门 */
  get_type?: number;
  /** 只有 get_type 为3，4 时才传*/
  dept_id?: string;
  /** 单独统计 诊所/村卫生室 时使用  和type_ids 二选一 同时传时category_ids优先*/
  category_ids?: string;
}
