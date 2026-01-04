/** 查询发货记录 */
export interface DtlHistoryParams {
  /** 当前细单的ID */
  sale_request_dtl_id: number;
  /**  细单里货品ID  */
  goods_id: number;
  /** 主单里的配送公司ID */
  delivery_company_id: number;
  /** 主单里的业务员ID */
  customer_id: number;
}

/** 单个自动核销 */
export interface OneAutoHXParams {
  /** 发货单ID */
  fhd_id: number[];
  /** 电汇认款行号/ID */
  dh_ids?: number[];
  /** 承兑认款ID */
  cd_ids?: number[];
  /** 期初ID */
  qc_ids?: number[];
  /** 转款 */
  zk_ids?: number[];
  /** 是否手动核销 */
  custom?: number;
  /** 核销金额 */
  amount?: number | string;
  sale_request_id?: number;
}

/** 发货单|生成借支流向 */
export interface GenerateByFhdParams {
  /** 发货单ID */
  fhd_id: number;
  /** 数量 */
  quantity: number;
}

/** 查询票折剩余金额 */
export interface TicketDiscountInfoParams {
  /** 客户ID */
  customer_id: number;
  /** 部门ID */
  dept_id: number;
}

/** 行为指标达成参数 */
export interface behaviorAchievementParams {
  /** 人员ID */
  user_id: number;
  /** 年度 */
  year: number | string;
  /** 部门ID */
  dept_id: number
  /**商控 */
  isSecondControlTarget: boolean
}

/** 单个行为 指标配置 */
export interface singleBehaviorTargetParams {
  /** 部门 */
  dept_id: number;
  /** 年度 */
  year: number | string;
}

/** 单个货品库存查询 */
export interface GoodsStockItemParams {
  /** 是否展示订单占用 */
  show_used?: number;
  /** 排除某个销售细单的占用数量 */
  except_used_for_dtl?: number;
  /** 展示用户的退货数量 */
  show_back_of_manager?: number;
  material_id: number;
  storehouse_id: number;
  batch_no: string;
  sys_company_id: number
}


/**查询协议列表供销售申请单选择 */
export interface AgreementForSaleRequestParams {
  /** 销售申请单id */
  sale_request_id: number;
  /** 货品id */
  goods_id: number;
}

/** 调整部门 */
export interface AdjustDeptParams {
  ids: number[];
  /** 编码 */
  code: string;
  /** 部门ID */
  dept_id: number;
}

export interface InitialDeliveryFeePayerParams {
  express_company_id: number;
  amount: number;
  delivery_method: number;
  'sale_request_ids[]': number[];
}

export interface initialDeliveryMethodParams {
  express_company_id: number;
  amount: number;
  'sale_request_ids[]': number[];
}
