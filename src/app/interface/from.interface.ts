/** 新增附件 */
export interface AttachForm {
  /** 模块ID */
  op_id: number;
  /** 附件所属表主键 */
  pk_id: number;
  /** 文件名 */
  file_name: string;
  /** 文件路径 */
  file_path: string;
  /** 文件大小 */
  file_size: number;
}

/** 上传附件 */
export interface UploadAttach {
  /** 上传文件 */
  file: string;
  /** 模块ID */
  op_id: number;
}

/** 新增部门 */
export interface DeptForm {
  /** 名称 */
  name: string;
  /** 父级ID */
  parent_id: number;
  /** 省份 */
  province_id?: number;
}

/** 部门设置表单 */
export interface deptSettingForm {
  /** 模块名 */
  module_value: number;
  /** 类型 */
  type_value: number;
  /** 部门ID */
  dept_ids: number[];
  /** 备注 */
  remark: string;
}

/** 新增权限 */
export interface PermissionForm {
  /** 标识名 */
  name: string;
  /** 名称 */
  display_name: string;
  /** 分类ID */
  category_id: number;
}

/** 新增权限分类 */
export interface PermissionCategorieForm {
  /** 分类名 */
  name: string;
  /** 描述 */
  description: string;
}

/** 新增角色 */
export interface RoleForm {
  /** 标识 */
  name: string;
  /** 名称 */
  display_name: string;
  /** 数据权限范围 */
  scope?: number;
  /** 描述 */
  description?: string;
}

/** 新增选项 */
export interface DdlForm {
  /** 值 */
  value: number;
  /** 键 */
  keyword: string;
  /** 名称 */
  name: string;
  /** 是否启用 0 停用 1 启用 */
  is_active: number;
  /** 排序值，从小到大排序 */
  weight: number;
  /** 额外值 */
  extra_value?: number;
}

/** 新增用户 */
export interface UserForm {
  /** 部门ID */
  dept_id: number;
  /** 登录名 */
  username?: number | string;
  /** 名称 */
  name: string;
  /** 密码 */
  password: string;
  /** 头像 */
  avatar: string;
  /** ERP编码 */
  uf_code: string;
  /** 状态 */
  status: number;
  /** 职位 */
  position: string;
  /** 角色ID */
  roles: [];
  /** 权限ID */
  permissions: [];
}

/** 新增货品 */
export interface GoodsDataForm {
  /** 名称 */
  name: string;
  /** 规格 */
  type?: string;
  /** 厂家ID */
  factory_id?: number;
  /** 每件数量 */
  rel?: number;
  /** 单位 */
  unit?: string;
  /** 销售税率 */
  sales_tax_rate?: number;
  /** 状态 */
  status?: number;
  /** ncc物料(货品) */
  material_ids?: number[];
  /** 备注 */
  memo?: string;
}

/** 批量修改货品税率 */
export interface BatchTaxrate {
  /** 货品ID */
  ids: number[];
  /** 税率 */
  tax_rate: number;
}

/** 部门货品绑定目标终端 */
export interface GoodsDeptBindTerminalForm {
  /** 部门货品ID[主ID] */
  dept_goods_id: number;
  /** 货品ID */
  goods_id: number;
  /** 部门ID */
  dept_id: number;
  /** 行业终端数据 */
  terminal_list: any[];
}

/** 部门货品绑定目标终端删除 */
export interface GoodsDeptDeleteBindTerminalForm {
  /** 部门货品ID[主ID] */
  dept_goods_id: number;
  /** 行业终端数据 */
  terminal_ids: number[];
}

/** 新增部门货品 */
export interface GoodsDgForm {
  /** 部门信息ID */
  goods_dept_id: number;
  /** 部门ID */
  dept_id: number;
  /** 货品ID */
  goods_id?: number;
  /** 基础价 */
  base_price?: number;
  /** 参考价 */
  ref_price?: number;
  /** 参考价分值 */
  ref_price_point?: number;
  /** 分值计算方式 */
  point_type: number;
  /** 定额分值 */
  fixed_point: number;
  /** 终端类型 */
  delivery_terminal_type: any;
  /** 状态*/
  status: any
}

/** 新增货品部门 */
export interface GoodsDeptForm {
  /** 部门ID */
  dept_id: number;
}
/**  新增商业白/黑名单商业配送公司*/
export interface GoodDgCompanyForm {
  /** 配送公司ID */
  delivery_company_ids: number[];
  /**部门货品ID */
  dept_goods_id: number;
}

/** 新增医院 */
export interface HospitalForm {
  /** 医院名称 */
  name: string;
  /** 医院等级 */
  level?: number;
  /** 医院性质 */
  property?: number;
  /** 状态 */
  status?: number;
  /** 医院类别 */
  type?: number;
  /** 医院类别2 */
  category?: number;
  /** 地区ID */
  district_id: number;
  /** 电话 */
  phone?: string;
  /** 地址 */
  address?: string;
  /** 历史名称 */
  old_name?: string;
  /** 简称 */
  short_name?: string;
  /** 三方数据医院名称 */
  second_name?: string;
  /** 医院编码 */
  code?: string;
  /** 专科 */
  special?: string;
  /** 天 */
  count_of_bed?: number;
  /** 床位 */
  count_of_day?: number;
}

/** 新增医院网络 */
export interface HospitalnetForm {
  /** 客户ID */
  customer_id: string;
  /** 医院ID */
  hospital_id?: number;
  /** 货品ID */
  goods_id?: number;
  /** 配送公司ID */
  company_id?: number;
  /** 协议销售范围 */
  cover_area?: number;
  /** 直营店数量 */
  direct_amount?: number;
  /** 地区ID */
  join_amount: number;
  /** 其他配送公司 */
  other_company?: string;
  /** 状态 */
  status?: string;
  /** 状态时间 */
  status_date?: string;
  /** 目标销量 */
  goal_qty?: string;
  /** 实际每月产生销量 */
  real_qty?: string;
}

/** 新增药店 */
export interface DrugstoreForm {
  /** 药店名称 */
  name: string;
  /** 药店类型 */
  type?: number;
  /** 医保类型 */
  assurance?: number;
  /** 重要程度 */
  importance?: number;
  /** 地区ID */
  district_id?: number;
  /** 地址 */
  address?: string;
  /** 电话 */
  phone?: string;
  /** 进货渠道 */
  in_channel?: string;
  /** 等级 */
  level?: number;
  /** 状态 */
  status?: number;
  /** 备注 */
  memo?: string;
}

/** 新增药店网络 */
export interface DrugstoreNetForm {
  /** 客户ID */
  customer_id?: number;
  /** 药店ID */
  drugstore_id?: number;
  /** 货品ID */
  goods_id?: number;
  /** 配送公司ID */
  company_id?: number;
  /** 覆盖范围 */
  cover_area?: string;
  /** 直营店数量 */
  direct_amount?: number;
  /** 加盟店数量 */
  join_amount?: number;
  /** 其他配送公司 */
  other_company?: string;
  /** 状态 */
  status: number;
  /** 状态时间 */
  status_date?: string;
  /** 目标销量 */
  goal_qty?: string;
  /** 实际每月产生销量 */
  real_qty?: string;
}

/** 新增厂家 */
export interface FactoryForm {
  /** 名称 */
  name: string;
}

/** 新增省份 */
export interface ProvinceForm {
  /** 名称 */
  name: string;
  /** 编码 */
  no: string;
}

/** 新增城市 */
export interface CityForm {
  /** 名称 */
  name: string;
  /** 编码 */
  no: string;
}

/** 新增县(区) */
export interface DistrictForm {
  /** 城市ID */
  city_id: number;
  /** 名称 */
  name: string;
  /** 编码 */
  no: string;
}

/** 新增客户 */
export interface CustomerForm {
  /** 姓名 */
  name: string;
  /** 身份证 */
  idcard: string;
  /** 省份ID */
  province_id: number;
  /** 城市ID */
  city_id: number;
  /** 业务省份 */
  reg_province_id: number;
  /** 性质 */
  type?: number;
  /** 代理人性质 */
  agent_type?: number;
  /** 业务性质 */
  business_type?: number;
  /** 网络终端 */
  terminal?: number;
  /** 来源 */
  source?: number;
  /** 状态 */
  status?: number;
  /** 网络状况 */
  desc?: string;
  /** 绑定ERP业务员 */
  operator_id?: string;
  /** 学术水平 */
  level?: string;
  /** 备注 */
  memo?: string;
  /** 推广人ID */
  promoter_id?: number;
}

/** 单个客户转移 */
export interface CustomerMigrateMoveSingle {
  /** 客户ID */
  customer_id: number | number[];
  /** 被转移人(原始用户) */
  from_user_id: number;
  /** 目标转移人(目标用户) */
  to_user_id: number;
  /** 转移项目 */
  options?: object;
}

/** 区域客户转移 */
export interface CustomerMigrateMoveArea {
  /** 被转移人(原始用户) */
  from_user_id: number;
  /** 省份 */
  province_id: number[];
  /** 转移城市 */
  city_id: number[];
  /** 目标转移人(目标用户) */
  to_user_id: number;
  /** 转移项目 */
  options?: object;
}

/** 全部客户转移 */
export interface CustomerMigrateMoveAll {
  /** 被转移人(原始用户) */
  from_user_id: number;
  /** 省份 */
  province_id: number[];
  /** 转移项目 */
  options?: object;
}

/** 客户业务员 */
export interface CustomeSalesmans {
  // 客户业务员ID
  id?: number;
  // ERP业务员ID
  customer_sync_id: number;
  // 是否转正
  formal: boolean;
}

/** 客户业务员保存 */
export interface CustomerSalesmanForm {
  /** 客户ID */
  customer_id: number;
  /** 业务员 */
  salesmans: CustomeSalesmans[];
}

/** 客户转移回滚操作 */
export interface CustomerMigrateRollback {
  /** 回滚项的ID */
  ids: number[];
}

/** 新增快递公司 */
export interface ExpressCompanyForm {
  /** 名称 */
  name: string;
}

/** 新增快递记录 */
export interface PostRecordForm {
  /** 客户 */
  customer_name?: string;
  /** 快递公司ID */
  courier_id: string;
  /** 快递单号 */
  courier_no: string;
  /** 邮寄日期 */
  mail_date?: string;
  /** 收件人 */
  receiver?: string;
  /** 收件人电话 */
  phone?: string;
  /** 收件人地址 */
  address?: string;
  /** 通知客户邮出 */
  customer_informed?: number;
  /** 重量类别 */
  weight_type: string;
  /** 重量 */
  weight?: number;
  /** 备注 */
  memo?: string;
}

/** 新增快递细单 */
export interface PostRecordDtlForm {
  /** 快递记录ID */
  record_id: number;
  /** 文档类型 */
  doc_type?: number;
  /** 单据号 */
  info?: string;
  /** 备注 */
  memo?: string;
}

/** 新增别名分类 */
export interface AliasTypeForm {
  /** 	分类名 */
  name: string;
  /** 操作码 */
  op_code?: string;
}

/** 新增别名记录 */
export interface AliasDataForm {
  /** 统一名 */
  name?: string;
  /** 别名 */
  aname: string;
  /** 分类ID */
  type_id?: number;
}

/** 新增联系人 */
export interface ContactForm {
  /** 客户ID */
  customer_id: number;
  /** 客户名称 */
  name: string;
  /** 手机 */
  mobile: string;
  /** 职务 */
  duty?: number;
  /** 性别 */
  sex?: number;
  /** 地址 */
  address?: string;
  /** 送货地区 */
  sendto_district_id?: number;
  /** 通信地区 */
  contact_district_id?: number;
  /** 通信地址 */
  post_address?: string;
  /** 邮箱 */
  email?: string;
  /** 身份证 */
  id_card?: string;
  /** 生日 */
  birthday?: string;
  /** QQ */
  qq?: string;
  /** 座机 */
  phone?: string;
  /** 传真 */
  fax?: string;
  /** 部门ID */
  dept?: number;
  /** 分管工作 */
  charge?: string;
  /** 备注 */
  memo?: string;
}

/** 新增商机 */
export interface VisitForm {
  /** 客户ID */
  customer_id: number;
  /** 拜访形式 */
  visit_form?: number;
  /** 沟通时间 */
  visit_date?: string;
  /** 回访任务 */
  return_task: string;
  /** 回访日期 */
  return_date: string;
  /** 回访状态 */
  is_returned?: boolean;
  /** 沟通内容 */
  content?: string;
}

/** 新增价格申请 */
export interface PriceRequestForm {
  /** 客户ID */
  customer_id: number;
  /** 部门货品ID */
  dept_goods_id: number;
  /** 申请价 */
  price: number;
  /** 结算价 */
  deal_price: number;
  /** 价格类型 */
  price_type: number;
  /** 失效日期 */
  price_expire: string;
  /** 备注 */
  memo: string;
}

/** 价格调整 */
export interface AdjustPriceForm {
  /** 货品id */
  dept_goods_id: number;
  /** 备注 */
  memo: string;
  /** 价格 */
  money: number;
  /** 类型 */
  type: number;
}


/** 新增销售协议 */
export interface AgreementForm {
  /** 生产厂家 */
  factory_id: number;
  /** 客户ID */
  customer_id: number;
  /** 商业公司ID */
  company_id: number;
  /** 协议编号 */
  agno: string;
  /** 协议类型 */
  type: number;
  /** 协议生效日 */
  begin_date?: string;
  /** 协议终止日 */
  end_date?: string;
  /** 签署日期 */
  sign_date?: string;
  /** 备注 */
  memo: string;

  /** 法人委托人 */
  client: string;
  /** 委托书有效起 */
  start_entrust: string;
  /** 委托书有效止 */
  end_entrust: string;
  /** 授信申请表 */
  sx_table: number;
  /** 审批表信息 */
  check_table: string;
  /** 货款方式 */
  hk_type: number;
  /** 商业公司调查表 */
  company_table: number;
  /** 填表日期 */
  write_date: string;
  /** 其他商业公司 */
  other_company?: string;
  /** 协议销售范围 */
  cover_area?: string;
  /** 保证金 */
  deposit?: number;
  /** 退换条款 */
  return_team?: string;
  /** 贷款结算方式 */
  settle_type?: number;
  /** 其他结算方式 */
  other_settle_type?: string;
  /** 授信周期 */
  pass_date?: string;
  /** 授信金额 */
  pass_sum?: number;
  /** 补充条款 */
  supplementary_provision?: string;
  /** 借支协议Ids */
  loan_agreement_ids: number[];
}

/** 新增协议细单 */
export interface AgreementDtlForm {
  /** 销售协议主表ID */
  agreement_id: number;
  /** 货品ID */
  goods_id: number;
  /** 供货价 */
  price?: number;
  /** 一级商业分销价 */
  l1_price?: number;
  /** 二级商业分销价 */
  l2_price?: number;
  /** 终端采购价 */
  purchase_price?: number;
  /** 终端零售价 */
  retail_price?: number;
  /** 任务量类别 */
  m_task_type?: number;
  /** 1月任务量 */
  m1?: number;
  /** 2月任务量 */
  m2?: number;
  /** 3月任务量 */
  m3?: number;
  /** 4月任务量 */
  m4?: number;
  /** 5月任务量 */
  m5?: number;
  /** 6月任务量 */
  m6?: number;
  /** 7月任务量 */
  m7?: number;
  /** 8月任务量 */
  m8?: number;
  /** 9月任务量 */
  m9?: number;
  /** 10月任务量 */
  m10?: number;
  /** 11月任务量 */
  m11?: number;
  /** 12月任务量 */
  m12?: number;
  /** 1季度开发进度 */
  s1?: number;
  /** 2季度开发进度 */
  s2?: number;
  /** 3季度开发进度 */
  s3?: number;
  /** 4季度开发进度 */
  s4?: number;
  /** 全年开发进度 */
  sum_season?: number;
  /** 全年任务量 */
  sum_month?: number;
  /** 推广协议编号 */
  attid?: string;
  /** 推广费（元/金盒） */
  fee?: string;
  /** 推广任务量 */
  task_qty?: string;
  /** 推广任务量类别 */
  task_type?: number;
  /** 推广协议签署日期 */
  sign_date?: string;
  /** 推广协议备注 */
  remark?: string;
  /** 补充协议编号 */
  attid2?: string;
  /** 补充费（元/金盒） */
  fee2?: string;
  /** 补充任务量 */
  task_qty2?: string;
  /** 补充任务量类别 */
  task_type2?: number;
  /** 补充协议签署日期 */
  sign_date2?: string;
  /** 折扣协议 开始时间 */
  discount_start?: string;
  /** 折扣协议 结束时间 */
  discount_end?: string;
  /** 月度任务量*/
  agreement_monthly?: Object;
  /**季度任务量  */
  agreement_season?: Object;
  /** 补充协议备注 */
  remark2?: string;
}

/** 新增医院季度任务 */
export interface AgreementHSeasonTasks {
  /** 协议ID */
  agreement_id?: number;
  /** 医院等级 1 一级 | 2 二级 | 3 三级 */
  hospital_level?: number;
  /** 第一季度 */
  s1?: number;
  /** 第二季度 */
  s2?: number;
  /** 第三季度 */
  s3?: number;
  /** 第四季度 */
  s4?: number;
}

/** 批量新增协议细单 */
export interface BatchagreementDtlForm {
  /** 销售协议主表ID */
  agreement_id: number;
  /** 货品ID */
  goods_ids: number[];
}

/** 电汇|承兑认款审核 */
export interface RecognitionCheckParams {
  /** 明细ID */
  ids: number[] | string[];
  /** 审核|弃审 true 审核 false 弃审 */
  audit: boolean;
  /** 所以公司 */
  sys_company_id: number;
}

/** 新增电汇认款细单 */
export interface PaymentDhDtlForm {
  /** 所属公司 */
  sys_company_id: number;
  /** AUTOID */
  dh_payment_id: number;
  /** 部门编码 */
  dept_id: number;
  /** 区域经理编码 */
  manager_id: number;
  /** 业务员编码 */
  operator_id: number;
  /** 款项类型 */
  ckxtype: number | string;
  /** 借支类型 */
  cjztype?: number | string;
  /** 确认金额 */
  iqrmoney: number;
  /** 推广保证金 */
  tg_bond_money?: string;
  /** 借支单号 */
  jzd_id?: number;
  /** 备注 */
  memo?: string;
}

/** 新增电汇认款细单 */
export interface PaymentDhDtlBatchForm {
  /** 所属公司 */
  sys_company_id: number;
  /** AUTOID */
  dh_payment_ids: number[];
  /** 部门编码 */
  dept_id: number;
  /** 区域经理编码 */
  manager_id: number;
  /** 业务员编码 */
  operator_id: number;
  /** 款项类型 */
  ckxtype: number | string;
  /** 借支类型 */
  cjztype?: number | string;
  /** 推广保证金 */
  tg_bond_money?: string;
}

/** 新增承兑认款细单 */
export interface HonorcheckitemForm {
  /** 所属公司 */
  sys_company_id: number;
  /** 承兑ID */
  cd_payment_id: number;
  /** 部门编码 */
  dept_id: string;
  /** 区域经理编码 */
  manager_id: string;
  /** 业务员编码 */
  operator_id: string;
  /** 款项类型 */
  ckxtype: number | string;
  /** 借支类型 */
  cjztype?: number | string;
  /** 确认金额 */
  iqrmoney: number;
  /** 推广保证金 */
  tg_bond_money?: string;
  /** 借支单号 */
  jzd_id?: number;
  /** 备注 */
  memo?: string;
}

/** 批量新增承兑认款细单 */
export interface HonorcheckitemBatchForm {
  /** 所属公司 */
  sys_company_id: number;
  /** 承兑ID */
  cd_payment_ids: number[];
  /** 部门编码 */
  dept_id: string;
  /** 区域经理编码 */
  manager_id: string;
  /** 业务员编码 */
  operator_id: string;
  /** 款项类型 */
  ckxtype: number | string;
  /** 借支类型 */
  cjztype?: number | string;
  /** 推广保证金 */
  tg_bond_money?: string;
}

/** 新增销售申请  */
export interface SalereqForm {
  agreement_ids: number[];
  /** 客户ID */
  customer_id?: number;
  /** 厂家ID */
  factory_id?: number;
  /** 商业公司ID */
  delivery_company_id?: number;
  /** 是否开票 0 否 1 是  */
  invoice_need?: number;
  /** 支付方式 */
  payment_type?: number;
  /** 运输方式 */
  trans_method?: number;
  /** 运费 */
  freight?: number;
  /** 汇款金额 */
  bill_amount?: number;
  /** 汇款日期 */
  bill_date?: string;
  /** 收货地区 */
  sendto_district_id: number;
  /** 收货人 */
  sendto_name?: string;
  /** 收货人地址 */
  sendto_address?: string;
  /** 收货人电话 */
  sendto_phone?: string;
  /** 是否退货 0 否 1 是 */
  back_flag?: number;
  /** 原始订单号 */
  origin_id?: number;
  /** 建议批号 */
  suggest_batch: string;
  /** 备注 */
  memo?: string;
  /** 子业务员备注 */
  sub_sale_memo?: string;
  /** 查货电话 */
  query_phone?: string;
  /** 承运公司 */
  trans_company?: string;
  /** 收货电话 */
  receive_phone?: string;
  /** 三方物流公司 */
  trans_company_3p?: string;
  /** 物流单号 */
  trans_no?: string;
  /** 到货日期 */
  receive_date?: string;
  /** 收票人电话 */
  phone?: string;
  /** 收票人邮箱 */
  email?: string;
}

/** 销售申请单细单 */
export interface SalereqDtlForm {
  /** 订单ID */
  sale_request_id: number;
  /** 货品价格ID */
  price_id: string;
  /** 单价 */
  unit_price: string;
  /** 数量 */
  quantity: number;
  /** 备案 */
  sale_record_dtl_id: number;
  /** 协议 */
  agreement_id: number;
  /** js类型 */
  js_type: number;
  /** 任务单id */
  task_goods_id: number;
  /** 备注 */
  memo?: string;
}

/** 销售申请单计算建议批号 */
export interface calculateBatchSuggestForm {
  /** 销售申请ID */
  sale_request_id: number;
  /** 销售申请细单IDs */
  sale_request_dtl_ids: number[];
}

/** ERP发货单编辑表单 */
export interface UfSyncFhdForm {
  /** 业务员编码 */
  cpersoncode: string;
  /** 业务员名称 */
  cpersonname: string;
  /** 部门编码 */
  cdepcode: string;
  /** 部门名称 */
  cdepname: string;
  /** 配送公司编码 */
  ccuscode: string;
  /** 配送公司名称 */
  ccusname: string;
}

/** 销售申请细单批量增加批号 */
export interface saleDtlAddBatchForm {
  /** 细单ID */
  sale_request_dtl_id: number;
  batches: Array<{ id: number; quantity: number }>;
}

/** 销售申请单明细批号数量修改 */
export interface editBatchQuantityForm {
  /** 批号ID */
  id: number;
  /** 数量 */
  quantity: number;
}

/** 修改销售申请流程和发货状态 */
export interface EditFlowStateForm {
  /** 销售单ID */
  ids: number[];
  /** 流程步骤 */
  flow_status: number;
  /** 发货状态 */
  state?: number;
}

/** 发货单分值调整 */
export interface FhdScoreForm {
  /** 发货单ID */
  fhd_id: number;
  /** 分值 */
  score: number;
  /** 原因 */
  desc: string;
  /** 操作者 */
  creator_id: number;
}

/** 审批流 */
export interface FlowForm {
  /** 标题 */
  title: string;
  /** 描述 */
  desc: string;
  /** 类名 */
  type: string;
}

/** 审批流步骤 */
export interface FlowProcessForm {
  /** 审批流主表ID */
  flow_id: number;
  /** 上一步ID */
  prev_process_id: number;
  /** 标题 */
  title: string;
  /** 用户类型 */
  user_type: number[];
  /** 描述 */
  desc?: string;
  /** 进入规则 */
  enter_condition?: string;
}

/** 提交审批|回退流程 */
export interface FlowCheckRun {
  /** 流程ID */
  flow_id: number;
  /** 模型ID */
  model_id: number;
  /** 步骤ID */
  process_id: number;
  /** 当前用户ID */
  user_id: number;
  /** 审批意见 */
  memo?: string;
  /** 提交类型 1为审批; 2为回退 */
  type: number;
}

/** 重置审批流 */
export interface RestFlow {
  /** 数据类型ID */
  model_ids: number[];
  /** 审批流类型 */
  flow_id: number;
}

/** 流向-别名库管理: 智能表头表单 */
export interface FlowAliasTableHead {
  /** 原始表头 */
  origin_header: string;
  /** 标准表头名称 */
  stander_header: number;
  /** 商业公司 */
  delivery_company_id?: number;
}

/** 流向-别名库管理: 商业公司表单 */
export interface FlowAliasCompany {
  /** 商业公司 */
  delivery_company_id: number;
  /** 商业公司曾用名 */
  alias_name: string;
}

/** 流向-别名库管理：产品规格表单 */
export interface FlowAliasGoodsSpec {
  /** 产品标准名 */
  goods_id: number;
  /** 产品别名 */
  goods_alias: string;
  /** 产品别名规格 */
  spec_alias: string;
  /** 商业公司 */
  delivery_company_id?: number;
}

/** 流向-别名库管理：终端表单 */
export interface FlowAliasTerminal {
  /** 终端标准名 */
  terminal_id: number;
  /** 终端别名 */
  alias_name: string;
  /** 商业公司 */
  delivery_company_id?: number;
  /** 省市县 */
  district_id: number;
}

/** 流向-别名库管理：计量单位 */
export interface FlowCalculateUnit {
  /** 计量单位 */
  unit_name: string;
  /** 计量单位别名 */
  alias_name: string;
  /** 商业公司 */
  delivery_company_id?: number;
}

/** 销售备案申请 */
export interface Salerecord {
  /** 备案日期 */
  record_date: string;
  /** 厂家 */
  factory_id: number;
  /** 是否明确开户人 */
  specific_customer: number;
  /** 开户人名 */
  customer_name?: string;
  /** 推广人 */
  promoter_id: number;
  /** 客户ID */
  customer_id?: number;
  /** 省份 */
  province_id?: number;
  /** 市区 */
  city_id?: number;
  /** 是否老客户 */
  is_old: number;
  /** 是否需要流向 */
  need_flow: number;
  /** 客户类型 */
  customer_type: number;
  /** 客户模型 */
  customer_pattern: number;
  /** 销售级别 */
  sale_level: number;
  /** 备注 */
  memo?: string;
}

/** 销售备案申请细单 */
export interface SalerecordDtl {
  /** 明确配送公司 */
  specific_delivery_company?: number;
  /** 配送公司 */
  delivery_company_id?: number;
  /** 手写配送公司 */
  custom_delivery_company_name?: string;
  /** 明确终端 */
  specific_terminal?: number;
  /** 手写终端 */
  terminal_name?: string;
  /** 终端 */
  industrys?: [];
  terminal_type?: number;
  /** 医院 */
  hospital?: number;
  /** 药店 */
  drugstore?: number;
  /** 终端名称 */
  // custom_terminals?: string;
  /** 货品 */
  goods_id?: number;
  /** 出票价 */
  ticket_price?: string;
  /** 与客户结算价 */
  deal_price?: string;
  /** 价格差异原因 */
  price_memo?: string;
  /** 1级推广供价 */
  price_1?: string;
  /** 备注 */
  memo?: string;
}

/** 批量修改协议 */
export interface AgreementEdit {
  /** 备案细单ID */
  ids: number[] | string[];
  /** 协议编码 */
  code: string;
  /** 开始日期 */
  code_begin_date: string;
  /** 结束日期 */
  code_end_date: string;
}

/** 批量绑定备案明细终端合伙人 */
export interface TerminalPartner {
  /** 终端关联表ID */
  ids: number[];
  /** 实际操作人 */
  operator_name: string;
  /** 电话 */
  operator_phone: string | number;
  /** 结算点数 */
  settlement_point: string | number;
}

/** 销售备案收款人 */
export interface SalerecordPayee {
  /** 备案主单ID */
  sale_record_id: number;
  /** 是否是公司 */
  is_company: number;
  /** 收款人姓名 */
  name: string;
  /** 开户所在地 */
  district_id?: number;
  /** 开户所在地数组 */
  district_ids?: any;
  /** 开户行 */
  bank_deposit?: string;
  /** 银行账号 */
  bank_account?: string;
  /** 备注 */
  memo?: string;
  /**类型 */
  type?: number;
  /**身份证 */
  id_card_no?: number;
  /**收款人id */
  promoter_cmaf_id?: number;
  /**联系电话 */
  mobile?: any;
}

/** 销售备案禁用收款人 */
export interface SalerecordDisabledPayee {
  /** 收款人姓名 */
  name: string;
  /** 银行账号 */
  bank_account: string;
  /** 状态 */
  status: number;
  /** 备注 */
  memo?: string;
}

/** 流向核实 */
export interface DrugFlowVerifyForm {
  /** 客户 */
  customer_id: number;
  /** 货品 */
  goods_id: number;
  /** 核实日期 */
  verify_date?: string;
  /** 核实方式 */
  verify_type?: number;
  /** 终端名称 */
  terminal?: string;
  /** 零售价格 */
  retail_price?: number;
  /** 产品批号及箱号 */
  lot_no?: string;
  /** 发货单号 */
  con_id?: string;
  /** 初步定论 */
  init_conc?: string;
  /** 备注 */
  memo?: string;
}

/** 期初余额 */
export interface BeginbalanceForm { }

/** 结算申请 */
export interface SettleMentApplyFrom {
  /** 业务员 */
  customer_id: number;
  /** 推广人 */
  promoter_id: number;
  /** 配送公司 */
  delivery_company_id?: number;
  /** 发货方式 */
  fh_type: number;
  /** 发货方式扣点 */
  fh_kd: number;
  /** 流向借支 */
  is_jz: number;
  /** 流向借支扣点 */
  jz_kd: number;
  /** 费用形式 */
  fy_type: number;
  /** 费用形式扣点 */
  fy_kd: number;
  /** 总代杂费扣除方式 */
  zdzf_type: number;
  /** 总代杂费扣点 */
  zdzf_kd: number;
  /** 管理费 */
  fee_gl?: number;
  /** 补充金额 */
  bc_amount?: number;
  /** 付款原因说明 */
  pay_reason?: string;
  /** 备注 */
  memo?: string;
  /** 历史尾款 */
  rest_history_total?: number;
  /** 可付历史尾款 */
  payable_history_total?: number;
  /** 取整金额 */
  round_total?: number;
  /** 差异金额是否贴票1/0 */
  rest_ticket: number;
}

/** JS细单表单 */
export interface SettleMentApplyDtlForm {
  /** 备案表ID */
  sale_record_dtl_id: number;
  /** JS类别 */
  js_type: number;
  /** JS级别 */
  js_level: number;
  /** 回款方式 */
  hk_type: number[];
  /** 承兑金额 */
  cd_amount: number;
  /** 承兑结算数量 */
  cd_quantity: number;
  /** 承兑拐点 */
  cd_kd: number;
  /** 电汇金额 */
  dh_amount: number;
  /** 电汇结算数量 */
  dh_quantity: number;
  /** 电汇拐点 */
  dh_kd: number;
  /** 运费 */
  fee_1?: number;
  /** 自定义运费 */
  custom_fee_1?: number;
  /** 送货上门费 */
  fee_2?: number;
  /** 快递费 */
  fee_3?: number;
  /** 库容费 */
  fee_4?: number;
}

/**
 * 批量生成细单
 */
export interface SettlementApplyDtlAddForm {
  /** 结算主单ID */
  settlement_id: number;
  /** 发货单ID */
  fhd_ids: number[];
}

/**
 * 新增结算汇总
 */
export interface SettlementMergeForm {
  /** 结算明细ID */
  ids: number[];
  /** 税率 */
  tax_rate: number;
  /** 税率计算类型 1乘 2除 */
  tax_rate_type: number;
  /** 取整金额 */
  round_amount: number;
  // 预计付款金额
  estimate_amount?: number;
}

/**
 * 收款明细新增
 */
export interface SettlementPayeeForm {
  /** 主单结单ID */
  settlement_id: number;
  /** 备案表付款人ID */
  sale_record_payee_id: number;
  /** 开户行 */
  bank_deposit: string;
  /** 银行账号 */
  bank_account: string;
  /** 付款类型 */
  fk_type: number;
  /** 付款金额 */
  fk_money: number;
  /** OA流水单号 */
  oa_no?: string;
  /** 备注 */
  memo?: string;
}

/** 结算申请包干制 */
export interface SettleMentApplyBgzFrom {
  /** 年月度 */
  time: string;
  /** 部门ID */
  dept_id: number;
  /** 费用支持 */
  support_fee?: number;
  /** 费用支持备注 */
  suport_fee_remark?: string;
  /** 发货未回款 */
  uncollected_money?: number;
  /** 发货未回款备注 */
  uncollected_money_remark?: string;
  /** 提成 */
  commission?: number;
  /** 提成备注 */
  commission_remark?: string;
  /** 承兑扣点 */
  deduct_point?: number;
  /** 其他费用 */
  other_fee?: number;
  /** 其他费用备注 */
  other_fee_remark?: string;
  /** 备注 */
  remark?: string;
}

/** 折扣管理表单 */
export interface TicketDiscountForm {
  /** 部门ID */
  dept_id: number;
  /** 客户ID */
  customer_id: number;
  /** 配送公司ID */
  company_id: number;
  /** 推广人ID */
  promoter_id: number;
  /** 终端类型 */
  terminal_type?: number;
  /** 医院 */
  hospital_id?: number;
  /** 药店 */
  drugstore_id?: number;
}

/** 折扣管理明细表单 */
export interface TicketDiscountDtlForm {
  /** 主单ID */
  ticket_discount_id: number;
  /** 订单类型 */
  type: number;
  /** 订单号 */
  data_id?: number;
  /** 金额 */
  amount: number;
  /** 备注 */
  memo?: string;
}

/**
 * 批量新增结算流向
 */
export interface SettlementDrugFlowAdd {
  /** 正式流向ID */
  drug_flow_formal_ids: number[];
  /** 结算细单ID */
  settlement_dtl_id: number;
}

/** 尾款记录新增 */
export interface RestLogForm {
  /** 部门ID */
  dept_id: number;
  /** 部门名称 */
  dept_name: string;
  /** 业务员ID */
  customer_id: number;
  /** 业务员名称 */
  customer_name: string;
  /** 区域经理ID */
  creator_id: number;
  /** 区域经理名称 */
  creator_name: string;
  /** 推广人ID */
  promeoter_id: number;
  /** 推广人名称 */
  promoter_name: string;
  /** 金额 */
  amount: number;
  /** 备注 */
  memo: string;
}

/**
 * 产品结算单价表单
 */
export interface GoodsUnitPriceForm {
  /** 年度 */
  year: string;
  /** 部门 */
  dept_id: number;
  /** 货品 */
  goods_id: number;
  /** 批号 */
  goods_no: string;
  /** 正品结算单价 */
  real_goods_price: number;
  /** 赠品结算单价 */
  send_goods_price: number;
  /** 备注 */
  memo: string;
}

/**
 * 部门余额
 */
export interface DeptBalanceForm {
  /** 部门ID */
  dept_id: number;
  /** 类型 */
  type: number;
  /** 金额 */
  money: number;
  /** 结算单ID */
  js_form_id: string;
}

/** 推广保证金主表单 */
export interface BondForm {
  /** 业务员编码 */
  un_code: string;
  /** 部门 */
  dept_id: number;
  /** 类型 */
  type: number;
  /** 状态 */
  status: number;
}

/** 推广保证金细单 */
export interface BondDtlForm {
  /** 主单ID */
  tg_bond_id: number;
  /** 区域经理 */
  manager_id?: number;
  /** 配送公司 */
  delivery_company_id?: number;
  /** 金额 */
  money: string;
  /** 来源 */
  source_type: number;
  /** 状态 */
  status: number;
  /** 交易日期 */
  deal_time: string;
  /** 实际打款人 */
  real_payee?: string;
  /** 账号 */
  account?: string;
  /** 来源单号 */
  source_id?: string;
  /** 备注 */
  remark?: string;
}

/** 编辑绑定保证金 */
export interface BondDtlEditBindForm {
  /** 销售申请细单ID */
  source_dtl_id: number;
  /** 保证金ID */
  tg_bond_id: number;
  /** 推广保证金 */
  money: string;
  /** 借支推广保证金归还日期 */
  borrow_return_time?: string;
}

/** 保证金转货款申请单 */
export interface TransferBzhForm {
  /** 到款方式 */
  dk_type: number;
  /** 款项类型 */
  kx_type?: number;
  /** 配送公司编码 */
  ccuscode: string;
  /** 配送公司名称 */
  ccusname: string;
  /** 客户编码 */
  cpersoncode: string;
  /** 客户名称 */
  cpersonname: string;
  /** 金额 */
  amount?: string;
  /** 推广保证金金额 */
  amount_tg?: number;
  /** 转款原因 */
  memo: string;
  /** 是否为推广保证金 */
  is_tg?: number;
}

/** 保证金转货款申请单批量 */
export interface TransferBzhBatchForm {
  /** 类型(承兑|电汇|期初|转款) */
  type: 'cd' | 'dh' | 'qc' | 'zk';
  /** ID集合 */
  ids: number[];
}

/** 保证金转货款申请单细单 */
export interface TransferBzhDtlForm {
  /** 主单ID */
  main_id: number;
  /** 所属公司 */
  sys_company_id: number;
  /** 电汇ID */
  dh_ids?: number[];
  /** 承兑ID */
  cd_ids?: number[];
  /** 期初ID */
  qc_ids?: number[];
  /** 转款ID */
  zk_ids?: number[];
}

/** 货款转保证金申请单 */
export interface TransferHzbForm extends TransferBzhForm { }

/** 货款转保证金申请单批量 */
export interface TransferHzbBatchForm extends TransferBzhBatchForm { }

/** 保证金转货款申请单细单 */
export interface TransferHzbDtlForm extends TransferBzhDtlForm { }

/** 保证金退款申请单 */
export interface TransferBtkForm extends TransferBzhForm {
  /** 代理区域 */
  region: string;
  /** 货品价格 */
  price_id: number;
  /** 金额 */
  amount?: string;
  /** 收款单位开户行 */
  bank_account: string;
  /** 付款单位开户名 */
  ban_deposit: string;
  /** 收款单位银行账户 */
  bank_no: string;
}

/** 保证金退款申请单批量 */
export interface TransferBtkBatchForm extends TransferBzhBatchForm { }

/** 保证金退款申请单细单 */
export interface TransferBtkDtlForm extends TransferBzhDtlForm { }

/** 营销转款申请单 */
export interface TransferYzkForm {
  /** 到款方式 */
  dk_type: number;
  /** 款项类型 */
  kx_type?: number;
  /** 转出单位编码(配送公司) */
  ccuscode_from: number;
  /** 转出单位名称(配送公司) */
  ccusname_from: string;
  /** 转入单位编码(配送公司) */
  ccuscode_to: number;
  /** 转入单位名称(配送公司) */
  ccusname_to: string;
  /** 转出业务员编码 */
  cpersoncode_from: number;
  /** 转出业务员名称 */
  cpersonname_from: string;
  /** 转入业务员编码 */
  cpersoncode_to: number;
  /** 转入业务员名称 */
  cpersonname_to: string;
  /** 转出区域经理 */
  manager_id_from: number;
  /** 转入区域经理 */
  manager_id_to: number;
  /** 备注(转款原因) */
  memo: string;
}

/** 营销转款申请单细单 */
export interface TransferYzkDtlForm extends TransferBzhDtlForm { }

/** 营销付款申请 */
export interface TransferYfkForm {
  /** 到款方式 */
  dk_type: number;
  /** 款项类型 */
  kx_type?: number;
  /** 单位编码(配送公司) */
  ccuscode: number;
  /** 单位名称(配送公司) */
  ccusname: string;
  /** 客户编码 */
  cpersoncode: number;
  /** 客户名称 */
  cpersonname: string;
  /** 备注(付款原因) */
  memo: string;
  /** 收款单位开户行 */
  bank_account: string;
  /** 付款单位开户名 */
  ban_deposit: string;
  /** 收款单位银行账户 */
  bank_no: string;
}

/** 营销付款申请细单 */
export interface TransferYfkDtlForm extends TransferBzhDtlForm { }

/** 客户到款通知申请 */
export interface TransferKdkForm {
  /** 到款方式 */
  dk_type: number;
  /** 款项类型 */
  kx_type?: number;
  /** 单位编码(配送公司) */
  ccuscode: number;
  /** 单位名称(配送公司) */
  ccusname: string;
  /** 客户编码 */
  cpersoncode: number;
  /** 客户名称 */
  cpersonname: string;
  /** 代理区域 */
  region: string;
  /** 汇款日期 */
  hk_date: string;
  /** 汇入行 */
  bank: string;
  /** 汇款人(或单位) */
  hk_user: string;
}

/** 客户到款通知申请细单 */
export interface TransferKdkDtlForm {
  /** 主单ID */
  main_id: number;
  /** 所属公司 */
  sys_company_id: number;
  /** 电汇ID */
  dh_ids?: number[];
  /** 承兑ID */
  cd_ids?: number[];
  /** 汇款金额(汇入金额) */
  amount: string;
}

/** 转款单(明细) */
export interface TransferForm {
  /** 到款方式 */
  dk_type: number;
  /** 款项类型 */
  kx_type?: number;
  /** 单位编码(配送公司) */
  ccuscode: number;
  /** 单位名称(配送公司) */
  ccusname: string;
  /** 客户编码 */
  cpersoncode: number;
  /** 客户名称 */
  cpersonname: string;
  /** 部门编码 */
  cdepcode: string;
  /** 部门名称 */
  cdepname: string;
  /** 区域经理 */
  cstcode: string;
  /** 区域经理名称 */
  cstname: string;
  /** 金额 */
  amount: string;
  /** 备注(付款原因) */
  memo: string;
}

/** 货款核销新增表单 */
export interface HkxkAddForm {
  /** 类别 */
  source_type: number;
  /** 来源单号 */
  source_id: number;
  /** 金额 */
  amount: number;
}

/** 转为终端数据 */
export interface IndustryTransform {
  /** 主单ID */
  industry_id: number;
  /** 终端名称 */
  name: string;
  /** 省 */
  province_id: number;
  /** 市 */
  city_id: number;
  /** 县 */
  district_id: number;
  /** 终端大类 */
  type_id: number;
  /** 终端性质 */
  property_id: number;
  /** 终端小类 */
  cate_id: number;
  /** 终端等级 */
  level_id: number;
  /** 终端地址 */
  address: string;
  /** 主要联系人 */
  liaison: string;
  /** 手机 */
  tel?: string;
  /** 营业执照编号 */
  licence_no?: string;
  /** 营业执照失效日期 */
  licence_expire_date?: string;
  /** 医生人数 */
  doctor_number?: string;
  /** 床位数 */
  bed_number?: string;
  /** 日门诊量 */
  clinic_number?: string;
  /** 特色专科 */
  specific_clinics?: string;
  /** 门店面积 */
  area?: string;
  /** 月均客户数 */
  avg_customer_number?: number;
  /** 月均销售额 */
  sale_volume?: string;
  /** 特点描述 */
  desc?: string;
}

/** 终端管理表单 */
export interface TerminalManageForm {
  /** 终端名称 */
  name: string;
  /** 省份 */
  province_id: number;
  /** 城市 */
  city_id: number;
  /** 县 */
  district_id: number;
  /** 终端大类 */
  type_id: number;
  /** 终端性质 */
  property_id: number;
  /** 终端小类 */
  category_id: number;
  /** 终端等级 */
  level_id: number;
  /** 终端地址 */
  address: string;
  /** 医生数 */
  doctor_number?: number;
  /** 日门诊量 */
  clinic_number?: number;
  /** 床位数 */
  bed_number?: number;
  /** 特色专科 */
  specific_clinics?: string;
  /** 店面面积 */
  area?: number;
  /** 月均客户数 */
  avg_customer_number?: number;
  /** 月均销售额 */
  sale_volume?: number;
  /** 特点描述 */
  desc?: string;
  /** 主要联系人 */
  liaison: string;
  /** 联系电话 */
  tel?: string;
  /** 营业执照号码 */
  licence_no: string;
  /** 执照到期时间 */
  licence_expire_date?: string;
}

/** 二级商业表单 */
export interface BusinessMaintenanceForm {
  /** 二级商业公司id */
  second_delivery_company_id: string;
  /** 一级商业公司 */
  delivery_company_id: number;
  /** 产品范围 */
  goods_scope: number;
}

/** 商业管理表单 */
export interface BusinessManageForm {
  /** 商业公司名称 */
  name?: string;
  /** 商业公司ERP编码 */
  code?: string;
  /** 省份 */
  province_id: number;
  /** 城市 */
  city_id: number;
  /** 县 */
  district_id: number;
  /** 合同有效期 */
  contract_expire_day: string;
  /** 医疗机构执业许可证 */
  licence_no: string;
  /** 许可证有效期至 */
  licence_expire_day: string;
  /** GSP编号 */
  gsp_no: string;
  /** GSP证书有效期至 */
  gsp_no_expire_day: string;
  /** 法人 */
  artificial_person?: string;
  /** 销售区域 */
  sale_area?: string;
  /** 财务负责人 */
  finance_chief?: string;
  /** 财务联系电话 */
  finance_chief_tel?: string;
  /** 开票名称 */
  invoice_title?: string;
  /** 纳税人识别号 */
  scc_no?: string;
  /** 开户行 */
  bank?: string;
  /** 银行账号 */
  bank_account?: string;
  /** 地址 */
  invoice_address?: string;
  /** 电话 */
  invoice_tel?: string;
  /** 收货人 */
  consignee?: string;
  /** 收货人电话 */
  consignee_tel?: string;
  /** 仓库联系人 */
  warehouse_liaison?: string;
  /** 仓库联系人电话 */
  warehouse_liaison_tel?: string;
  /** 仓库地址 */
  warehouse_address?: string;
}

/** 快递公司 */
export interface ExpressCompanyForm {
  /** 类型 */
  type: number;
  /** 快递公司名称 */
  name: string;
  /** 简称 */
  short_name: string;
  /** 负责人 */
  contact_name?: string;
  /** 联系电话 */
  contact_phone?: string;
  /** 适用部门 */
  depts?: number[];
  /** 适用城市 */
  cities?: number[];
  /** 适用省份 */
  provinces?: number[];
  /** 状态 */
  status?: number;
}

/** 物流标签表单 */
export interface LogisticsTagsForm {
  /** 销售申请单号 */
  sale_request_ids: number[];
  /** 收货地区 */
  sendto_area?: string;
  /** 发货件数 */
  amount?: number;
  /** 公司简称 */
  delivery_company_id: number;
  /** 物流简称 */
  express_company_id: number;
  /** 打印单号信息 */
  print_order_no: string;
  /** 打印份数 */
  number_of_prints: number;
  /** 收货人 */
  sendto_name?: string;
  /** 收货地址 */
  sendto_address?: string;
  /** 收货电话 */
  sendto_phone?: string;
}

/** 物流标签批量生成 */
export interface LogisticsTagsBatchForm {
  /** 开始日期 */
  ddate_start: string;
  /** 结束日期 */
  ddate_end: string;
}

/** 物流标签批量生成 */
export interface AchieReleaseForm {
  dept_id: string;
  sys_company_id: string;
  type: number;
  month_1: string;
  month_2: string;
  month_3: string;
  month_4: string;
  month_5: string;
  month_6: string;
  month_7: string;
  month_8: string;
  month_9: string;
  month_10: string;
  month_11: string;
  month_12: string;
}

/** 发货单流向借支生成 */
export interface FhdDrugFlowBorrowGenerateForm {
  /** 流向 */
  drug_flows: any[];
  /** 发货单id */
  fhd_id: number;
}
/** 商业公司库存批量增加 */
export interface CompanyInventitem {
  /** 商业公司ID */
  delivery_company_id: number;
  /** 货品ID */
  goods_id: number;
  /** 批次号 */
  goods_batch: number | string;
  /** 库存数量 */
  inventory: number;
}

export interface CompanyInventBatchForm {
  request_data: CompanyInventitem[];
}

/** 科室大数据表单 */
export interface hospitalDeptForm {
  /** 终端ID */
  terminal_id: number;
  /** 终端名称 */
  host_name: string;
  /** 一级科室名称 */
  big_dept: string;
  /** 二级科室名称 */
  dept_name: string;
}

/** 医生大数据管理 */
export interface doctorsDeptForm {
  /** 终端ID */
  terminal_id: number;
  /** 终端名称 */
  host_name: string;
  /** 科室ID */
  hos_depart_id: number;
  /** 二级科室名称 */
  dept_name: string;
  /** 医生名称 */
  doctor_name: string;
  /** 职称 */
  position_name: string;
  /** 擅长 */
  be_good_at?: string;
  /** 介绍 */
  introduction?: string;
}

/** 医院终端上量 */
export interface hospitalQuantityForm {
  /** 所属年份 */
  data_year: number;
  /** 责任人 */
  principal_id: number;
  /** 终端医院 */
  terminal_id: number;
  /** 产品和规格 */
  goods_id: number;
  /** 去年月均销量 */
  last_year_month_avg?: number;
  /** 去年单点增长率 */
  last_year_single_growth_rate?: number;
  /** 竞品名称 */
  competitor?: string;
  /** 竞品月均销量 */
  competitor_month_avg?: number;
  /** 类品名称 */
  similar?: string;
  /** 类品月均销量 */
  similar_month_avg?: number;
  /** 首次开发月份 */
  first_dev_month?: string;
  /** 上一年形成月销量 */
  last_year_form_month_sale?: number;
  /** 锁定季度 */
  lock_quarter?: number;
  /** 流向开始月份 */
  flow_month_start?: number;
  /** 流向结束月份 */
  flow_month_end?: number;
  /** 备注 */
  memo?: string;
  /** 项目名称 */
  month_data?: hospitalQuantityMonths[];
}

/** 目标终端表单 */
export interface targetTerminalForm {
  /** 年度 */
  year: number;
  /** 省区 */
  province_id: number;
  /** 销售代表 */
  sales_reps: string;
  /** 业务员 */
  uf_operator_id: number;
  /** 产品 */
  goods_id: number;
  /** 终端 */
  terminal_id: number;
}

/** 医院上量指标月份 */
export interface hospitalQuantityMonths {
  /** 当前年份 */
  this_year: number;
  /** 月份一 */
  month_1_num: number;
  /** 月份二 */
  month_2_num: number;
  /** 月份三 */
  month_3_num: number;
  /** 月份四 */
  month_4_num: number;
  /** 月份五 */
  month_5_num: number;
  /** 月份六 */
  month_6_num: number;
  /** 月份七 */
  month_7_num: number;
  /** 月份八 */
  month_8_num: number;
  /** 月份九 */
  month_9_num: number;
  /** 月份十 */
  month_10_num: number;
  /** 月份十一 */
  month_11_num: number;
  /** 月份十二 */
  month_12_num: number;
}

/** 出差表单 */
export interface evectionForm {
  /** 计划名称 */
  plan_name: string;
  /** 出差类型 */
  evection_type?: number;
  /** 是否按同程票价报销 */
  is_self_drive_reimburse: number;
  /** 承包人结算扣除 */
  is_contractor_settle_deduct: number;
  /** 出差开始时间 */
  start_date: string;
  /** 出差结束时间 */
  end_date: string;
  /** 交通方式 */
  visit_means: number;
}

/** 出差OA总结表单 */
export interface evectionOaSummariseAuditForm {
  /** 实际出差开始时间 */
  actual_start_date: string;
  /** 实际出差结束时间 */
  actual_end_date: string;
  /** 实际交通方式 */
  actual_visit_means: number;
}

/** 计算利率维护表单 */
export interface intersetRateForm {
  /** 所属公司 */
  sys_company_id: number;
  /** 授信类型 */
  type: number;
  /** 宽限期(月) */
  months: number;
  /** 利率 */
  rate: number;
  /** 备注 */
  remark?: string;
}

/** 行为指标下达表单 */
export interface releaseBehaviorTargetForm {
  /** 部门 */
  dept_id: number;
  /** 年度 */
  year: number | string;
  /** 代理商会 */
  agency_commerce: number;
  /** 出差 */
  evection: number;
  /** 客户拜访 */
  customer_visit: number;
  /** 连锁总部拜访(常驻城市) */
  chain_headquarters_visit: number;
  /** 连锁总部拜访(非常驻城市) */
  chain_headquarters_visit_nr: number;
  /** 连锁门店拜访(常驻城市) */
  chain_stores_visit: number;
  /** 连锁门店拜访(非常驻城市) */
  chain_stores_visit_nr: number;
  /** 商业拜访(常驻城市) */
  delivery_company_visit: number;
  /** 商业拜访(非常驻城市) */
  devlivery_company_visit_nr: number;
}

/** 常驻城市 */
export interface residentCityForm {
  /** 城市ID */
  resident_city_id: number;
}

/** 流向-批量核实流向 */
export interface verifyOfBatchForm {
  /** 流向ID */
  ids: number[];
  /** 销售月份 */
  sale_month: string;
}

/**
 * 商业直连表单
 */
export interface compManageForm {
  /** 商业公司 */
  delivery_company_id: number;
  /** 直连方式 */
  type: number;
  /** 商务负责人 */
  person_id: number;
  /** 直连进度 */
  step: number;
  /** 备注 */
  remark: string;
}

/**
 * sg资金余额表高级搜索
 */
export interface sgSearchCallback {
  /** 所属公司 */
  sys_company_id: number;
  /** 打款人 */
  payer_id: number;
}

/**
 * 集采结算单>生成细单表单
 */
export interface settlementDtlAddForm {
  /** 结算单ID */
  settlement_id: number;
  /** 流向id或历史结算单id */
  ids: number[];
}

/**
 * 包销任务新增表单
 */
export interface stockAllocationForm {
  /** 分配类型 */
  type: string;
  /** 所属公司ID */
  sys_company_id: number;
  /** 物料ID */
  material_id: number;
  /** 批号 */
  batch_no: number;
  /** 失效时间 */
  validated_at: string;
  /** 生产日期 */
  produced_at: number;
  /** 仓库ID */
  storehouse_id: number;
}

/**
 * 包销任务状态变更
 */
export interface changeStockAllocationForm {
  /** 状态 */
  status: number;
  /** 取消原因 */
  reason: string;
}


/**
 * 包销任务细单新增
 */
export interface stockAllocationDtlForm {
  /**
   * 客户
   */
  customer_id: null | string;
  /**
   * 配送公司
   */
  delivery_company_id: null | string;
  /**
   * 部门
   */
  dept_id: null | string;
  /**
   * 任务锁定
   */
  is_lock_stock: string;
  /**
   * 省份
   */
  province_id: null | string;
  /**
   * 分配数量
   */
  quantity_allocation: string;
  /**
   * 包销任务ID
   */
  stock_allocation_id: string;
  /**
   * 用户
   */
  user_id: null | string;
}

/** 原始流向>批量/按条件流向核实 */
export interface batchVerifyForm {
  /** 流向ID */
  ids: number[];
  /** 销售月份 */
  check_month: string;
}

/** 进销存台账表单 */
export interface accountBookForm {
  /** ID */
  id: number;
  /** 库存差异原因 */
  inventory_diff_memo: string;
  /** 系统初始化库存 */
  init_inventory: string;
}

/** 出入库登记表单 */
export interface warehousingRegistrationForm {
  /** ID */
  id: number;
  /** 配送公司 */
  delivery_company_id: number;
  /** 货品id */
  goods_id: number;
  /** 出入库类型 */
  operate_type: number;
  /** 出入库时间 */
  operate_time: string;
  /** 数量 */
  number: number;
  /** 备注 */
  memo: string;
}

/** 新增集采任务单 */
export interface centralizedProcurementForm {
  /**
   * 生效月份
   */
  effective_month: string;
  /**
   * 品类id
   */
  goods_class_id: number;
  /**
   * 身份证号码
   */
  id_card_no: string;
  memo: string;
  promoter_id: number;
  /**
   * 协议编码
   */
  protocol_number: string;
  province_id: number;
  /**
   * 备案日期
   */
  record_date: string;
  sys_company_id: number;
  /**
   * 失效月份
   */
  validated_month: string;
}

/** 新增集采任务细单 */
export interface centralizedProcurementTaskGoodsForm {
  /**
   * 基内价
   */
  basis_price: string;
  /**
   * 中标价
   */
  bid_price: string;
  /**
   * 配送公司
   */
  delivery_company_id: number;
  /**
   * 商业配送价
   */
  delivery_price: string;
  /**
   * 标准配送费率
   */
  delivery_rate: string;
  /**
   * 产品
   */
  goods_id: number;
  outside_basis_price: string;
  /**
   * 客户任务
   */
  task_id: number;
}


/** 新增集采终端任务单
 */
export interface centralizedProcurementTaskTerminalForm {
  /**
   * 基础销量
   */
  basis_sales_volume: number;
  /**
   * 保证金
   */
  bond: string;
  /**
   * 生效月度
   */
  effective_month: string;
  /**
   * 医院
   */
  hospital_id: number;
  month_1: number;
  month_10: number;
  month_11: number;
  month_12: number;
  month_2: number;
  month_3: number;
  month_4: number;
  month_5?: number;
  month_6: number;
  month_7: number;
  month_8: number;
  month_9: number;
  /**
   * 推广增量
   */
  promotion_sales_volume: number;
  /**
   * 未达量结算系数
   */
  rat: string;
  /**
   * 合计量
   */
  sales_total: number;
  /**
   * 产品任务单
   */
  task_goods_id: number;
  /**
   * 失效月度
   */
  validated_month: string;
}


/** 批量修改未达量系数 */
export interface editBctchTaskTerminalRatForm {
  /**task_goods_id */
  task_goods_id: number;
  /** IDS */
  ids: number[];
  /** 未达量系数 */
  rat: number;
}

/** 进销存台账重计 */
export interface recountForm {
  /** 商业公司id */
  delivery_company_id: number;
  /** 月份 */
  month: string;
}

/** 新增借支协议(通过销售申请单) */
export interface agreementLoanSaleRequestForm {
  /**货品id */
  goods_id: number;
  /**销售申请单id */
  sale_request_id: number;
  /**所属公司 */
  sys_company_id: number;
  /**客户id */
  customer_id: number;
  /**公司id */
  company_id: number;
}

/** 借支协议调整还期 */
export interface AdjustmentDateForm {
  /**时间 */
  expect_return_date: string;
}

/** 新增产品格局 */
export interface goodsPatternForm {
  /**
   * id
   */
  id: number
  /**
  * 价格
  */
  base_price?: string;
  /**
   * 中标价
   */
  bid_price: string;
  /**
   * 厂家名称
   */
  company_name: string;
  /**
   * 产品名称
   */
  goods_name: string;
  /**
   * 产品规格
   */
  goods_type: string;
  /**
   * 医院开发id
   */
  hospital_dev_id: number;
  /**
   * 备注
   */
  remarks: string;
  /**
   * 销量
   */
  sales_volume: string;
  /**
   * 格局类型  1类品  2竞品
   */
  type: number;
}
/** 新增客户格局 */
export interface customerPatternForm {
  id: number
  /**
     * 厂家
     */
  company_name: string;
  /**
   * 通用
   */
  currency: string;
  /**
   * 产品和规格
   */
  goods: string;
  /**
   * 医院开发id
   */
  hospital_dev_id: number;
  /**
   * 客户姓名
   */
  name: string;
  /**
   * 电话号码
   */
  phone: string;
  /**
   * 备注
   */
  remarks: string;
  /**
   * 类型： 1类品客户  2竞品客户
   */
  type: number;
}
/** 新增配送格局 */
export interface deliveryPatternForm {
  id: number
  /**
   * 配送公司名称
   */
  company_name?: string;
  /**
   * 医院开发id
   */
  hospital_dev_id: number;
  /**
   * 备注
   */
  remarks?: string;
  /**
   * 格局类型
   */
  type: number;
}
/** 新增药事会 */
export interface pharmacyMeetingForm {
  id: number
  /**
     * 参会人
     */
  attendee: string;
  /**
   * 产品
   */
  goods: string;
  /**
   * 医院开发id
   */
  hospital_dev_id: number;
  /**
   * 备注
   */
  remarks: string;
  /**
   * 会议状态 0取消 1待开  2已开
   */
  status: number;
  /**
   * 会议主题
   */
  theme: string;
  /**
   * 会议时间
   */
  time: string;
}

/**
 * 获去客户上一次js价
 */
export interface LastPriceForm {
  //客户id
  customer_id: number;
  //货品id
  goods_id: number;
  //价格
  deal_price: number;
}

/** 指定部门货品省份*/
export interface SetProvinceForm {
  /** 省份id */
  control_province_list: string;
}
/** 批量新增物料信息*/
export interface ConferencesMaterialForm {
  /** 物料 */
  batch_list: BatchList[];
}
export interface BatchList {
  conferences_id: number;
  material_id: number;
  material_num: number;
  storehouse_id: number;
}
/** 免息额度表单*/
export interface InterestFreeForm {
  /**
   * 免息额度
   */
  amount: string;
  /**
   * 配送公司
   */
  delivery_company_id: number;
  /**
   * 部门
   */
  dept_id: number;
  /**
   * 免息月度
   */
  if_month: string;
  /**
   * 备注
   */
  remarks: string;
  /**
   * 所属公司
   */
  sys_company_id: number;
}
/** 获取可选js类型*/
export interface JsTypeForm {
  deal_price: number;
  dept_id: number;
  sys_company_id: number;
  unit_price: number;
}
/** 添加医院协防*/
export interface HospitalCollaborativeForm {
  /**
   * 学术专员id，参考 学术会议选学术经理
   */
  academic_specialist_id: number;
  apply: Apply[];
  /**
   * 领用原由
   */
  apply_material_reason: string;
  /**
   * 区域负责人id，参考获取用户接口
   */
  area_director_id: string;
  /**
   * 协访日期
   */
  collaborative_date: string;
  /**
   * 协访名称
   */
  collaborative_name: string;
  /**
   * 协访目的
   */
  collaborative_target: string;
  /**
   * 协访类型，1=>'区域经理单独协该',2=>'陪同协该'
   */
  collaborative_type: number;
  /**
   * 专家等级
   */
  expert_level: string;
  /**
   * 专家姓名
   */
  expert_name: string;
  /**
   * 费用
   */
  fee: number;
  /**
   * 产品，可多选  多个id 比如1,2,3
   */
  goods_ids: string;
  /**
   * 科室，可多选  多个id 比如 1,2,3
   */
  hospital_department: string;
  /**
   * 医院id，请参考医院拜访接口
   */
  hospital_id: string;
  /**
   * 院内职位
   */
  inner_job: string;
  /**
   * 是否领料，0:否 1：是 为1时 理由必填
   */
  is_apply_material: number;
  /**
   * 提交OA
   */
  is_submit_oa: number;
  /**
   * 级别，参考DDL  TERMINAL_LEVEL
   */
  level_id: string;
  /**
   * 产品线
   */
  product_line: number;
  /**
   * 省份id，DDL中province
   */
  province_id: number;
  /**
   * 现销量
   */
  sale_number: string;
  /**
   * 社会职业
   */
  social_job: string;
}
export interface Apply {
  /**
    * 物料编码，取物料列表的编码
    */
  material_code: string;
  /**
   * 物料id，取物料列表的id
   */
  material_id: number;
  /**
   * 数量，需求数据
   */
  material_num: number;
  /**
   * 仓库id
   */
  storehouse_id: number;
}
/** 启禁用借支额度台账*/
export interface activeQuotaBookForm {
  /** ID */
  ids: number[];
  /** 状态 */
  status: number;
}

/** 终端上量配置添加*/
export interface batchSaleRecordConfigForm {
  /**
    * 月均销量增长率
    */
  add_rate: number;
  /**
   * 月均销量增长值
   */
  add_value: number;
  /**
   * 1:全部 2：任一
   */
  complete_condition: number;
  /**
   * 1:终端分类  目前只有一个值
   */
  config_type: number;
  /**
   * 品类id
   */
  goods_class_id: number;
  /**
   * 终端等级
   */
  level_id: number;
  /**
   * 备注
   */
  memo: string;
}

/** 推广员表单*/
export interface PromoterForm {
  /** 姓名 */
  name: string;
  /** 手机号 */
  mobile: number;
  /** 省份id */
  province_id: number;
  /** 身份证号 */
  id_card: string;
  /** 状态 */
  status: number;
  /** 客户id */
  customer_ids: number[];
}

/** 获取批号*/
export interface DtlBatchsForm {
  with_trashed: number;
  sale_request_dtl_id: number;
  pi: number;
  ps: number;
}
/** 销售折扣台账新增 */
export interface SaleDiscountForm {
  /**
   * 部门
   */
  dept_id: number;
  /**
   * 是否计业绩
   */
  is_performance: boolean;
  /**
   * 业务员
   */
  operator_id: number;
  /**
   * 状态
   */
  status: boolean;
  /**
   * 所属公司
   */
  sys_company_id: number;
  /**
   * 折扣类型, SALE_DISCOUNT.TYPE
   */
  type: number;
}

/** 销售折扣台账充值 */
export interface RechargeSaleDiscountForm {
  /**
   * 充值类型
   */
  source_type?: number;
  /**
   * 金额
   */
  money?: number;
  /**
   * 备注
   */
  remark: string;
}


/** 编辑修改结算申请预留票折数据 */
export interface SettleMentApplyeditReserveInfoFrom {
  reserve_operator_id: number;
  reserve_ticket_discount: number;
}

/** 推广员加入客户*/
export interface PromoterFavorForm {
  /** 推广员id */
  id: number;
  /** 姓名 */
  name: string;
  /** 身份证号 */
  id_card: string;
}
/** 共享推广人*/
export interface PromoterShareForm {
  /** 推广员id */
  id: number;
  /** 客户id */
  user_id: number;
}
/** 营销转款批量新增*/
export interface TransferYzkBatchForm {
  type: string;
  ids: number[];
  sys_company_id: number;
  operator_id_to: number;
  delivery_company_id_to: number;
  manager_id_to: number;
  manager: any;
  memo: string;
}
/** 批量设置商业公司黑/白名单*/
export interface GoodDgBatchCompanyForm {
  /**
   * 所选公司id 传数组
   */
  company_ids: string[];
  /**
   * 货品部门集合中所选ID 非必填项
   */
  goods_dept_id?: number;
  /**
   * 货品ID 非必填项
   */
  goods_id?: number;
  /**
   * 操作类型：新增黑：AddBlack，新增白：AddWhite,删除黑：DelBlack,删除白：DelWhite
   */
  type: string;
}

export interface bindSaleDiscountForm {
  /** 立即折扣 */
  immediate_discount: string;
  /** 销售折扣id */
  sale_discount_ids: number[];
  /** 销售折扣合计 */
  sale_discount_total: string;
  /** 医院预留id */
  ticket_discount_ids: number[];
  /** 医院预留新id */
  ticket_discount_ledger_ids: number[];
}

/** 调价 */
export interface PriceAdjustmentForm {
  /**
   * 中标价
   */
  bid_price?: number;
  /**
   * 调价说明
   */
  change_price_desc?: string;
  /**
   * 调价理由
   */
  change_reason?: string;
  /**
   * 开单扣率
   */
  delivery_rate?: number;
  /**
   * 折扣率
   */
  discount_rate?: number;
  /**
   * 是否有折扣
   */
  has_discount?: number;
  /**
   * 备注
   */
  remark?: string;
  /**
   * 出票价
   */
  ticket_price?: number;
}

/** 批量确认列表 */
export interface BatchConfirmParams {
  /** 备案主单ID */
  sale_record_id?: number;
  /** 终端列表 */
  terminal_list?: string[];
  /** 终端ID列表 */
  terminal_id_list?: number[];
}

/** 数据更正 */
export interface flowRecordUpdateForm {
  /** 终端ID */
  terminal_id?: number;
  /** 终端名称 */
  terminal_name?: string;
  /** 货品ID */
  goods_id?: number;
  /** 货品名称 */
  goods_name?: string;
  /** 货品规格 */
  goods_spec?: string;
  /** 货品批号 */
  goods_batch?: string;
  /** 销售日期 */
  sale_date?: string;
  /** 销售单价 */
  sale_price?: number;
  /** 销售数量 */
  sale_number?: number;
  /** 销售金额 */
  sale_total_price?: number;
  /** 销售申请单号 */
  sale_request_id?: number;
  /** 货品单位 */
  goods_unit?: string;
  /** 生产厂家 */
  manufacturer?: string;
  /** 生产日期 */
  product_date?: string;
  /** 有效期 */
  due_date?: string;
  /** 业务员 */
  customer_name?: string;
  /** 备注 */
  mark?: string;
}

/** 新增两率表表单 */
export interface twoRateForm {
  /**
   * 病区覆盖率
   */
  bq_fg_rate?: string;
  /**
   * 处方达标率
   */
  cf_db_rate?: string;
  /**
   * 配送公司名称 手填
   */
  delivery_company_name?: string;
  /**
   * 进院月份 格式 yyyy-m
   */
  due_date?: string;
  /**
   * 货品id
   */
  goods_id?: number;
  /**
   * 1:是 0:否
   */
  is_bg?: number;
  /**
   * 急病覆盖率
   */
  jz_fg_rate?: string;
  /**
   * 备注
   */
  mark?: string;
  /**
   * 最高限(盒)
   */
  max_number?: number;
  /**
   * 推广人列表id
   */
  promoter_id?: number;
  /**
   * 目标销量
   */
  target_number?: number;
  /**
   * 终端id
   */
  terminal_id?: number;
  /**
   * 参考终端开发 医院分类
   */
  terminal_type?: number;
  /**
   * 年度
   */
  year?: number;
  [property: string]: any;
}

export interface terminalMergeForm {
  /** 终端ID */
  origin_ids?: number[];
  /** 终端名称 */
  merge_to_id?: number;
}

export interface promoterMergeForm {
  promoter_ids?: number[];
}
export interface bindCustomerForm {
  customer_ids?: number[];
}
export interface BatchStatusChangeForm {
  ids: number[];
  status: number;
}
export interface addDtlHistoryBatchsForm {
  sale_request_id: number;
  sale_request_dtls: any[];
}

export interface promoterChangeNoticeForm {
  status: string;
  customer_name: string;
  promoter_name: string;
  manager_name: string;
  terminal_name: string;
}

/** 票折台账表单 */
export interface TicketDiscountLedgerForm {
  id?: number;
  delivery_company_id: number;
  dept_id: number;
  goods_id: number;
  sys_company_id: number;
}

export interface RechargeTicketDiscountForm {
  /**
   * 金额
   */
  amount?: string;
  /**
   * 备注
   */
  memo?: string;
}

export interface SettlementTicketDiscountDtlForm {
  id: number;
  deduct_amount: number;
}
/** 结算两票制票折抵扣 */
export interface SettlementTicketDiscountForm {
  settlement_dtl_id: number;
  ticket_discount_ledger_dtl_ids: SettlementTicketDiscountDtlForm[];
}

export interface LastPayeeInfoParams {
  is_company: number;
  name: string;
}

/** 备案表重复备案提醒 */
export interface RepeatNoticeForm {
  goods_id: number;
  terminal_ids: number[];
}


/** 获取明细重复信息 */
export interface TicketDiscountDtlRepeatInfoForm {
  code: string;
  type: number;
}


/** 发货地址表单 */
export interface deliveryCompanyAddressForm {
  delivery_company_id: number;
  type: number;
  address: string;
  remark: string;
}

export interface editWarehouseAddressForm {
  ids: number[];
  warehouse_address: string;
}



export interface DeliveryFeeExemptForm {
  id: number;
  express_company_id: number;
  dept_id: number;
  start_quantity: number;
  business_scope: number;
  product_scope: number;
  status: number;
  remark: string;
}
