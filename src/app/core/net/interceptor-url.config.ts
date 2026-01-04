/** 需要拦截提示信息路由 */
const intercpeptorUrl: string[] = [
  '/auth/permissions',
  '/auth/init',
  '/auth/data',
  '/flow/check/next',
  '/flow/check/data',
  '/cabin/index_release/getBehaviorAchievementList',
  '/cabin/index_release/getBehaviorTarget',
  '/cabin/index_release/getDeptBehaviorAchievementList',
  '/alias/sys_terminal/getTerminalGrade',
  '/sale_request/dtl/get-js-type',
  '/goods/dg/company/batch_set',
  '/sale_record/dtl/terminal/get_batch_confirm_list',
  '/discount/sale/review/verify_count',
  '/bond/dtl/verify_count',
  '/delivery_company_psi/delete_calc_cache_key',
  '/sale_record/get_diffrent_sale_records/'
];

/** 需要更新全局缓存的路由 */
const globalCacheUrl: string[] = [
  '/factory/add',
  '/factory/edit',
  '/factory/delete',

  '/dept/add',
  '/dept/edit',
  '/dept/dept/delete',

  '/goods/dept/add',
  '/goods/dept/edit',
  '/goods/dept/delete',

  '/ddl/add',
  '/ddl/edit',
  '/ddl/delete',

  '/province/add',
  '/province/edit',
  '/province/delete',

  '/city/add',
  '/city/edit',
  '/city/delete',

  '/district/add',
  '/district/eidt',
  '/district/delete',

  '/alias/type/add',
  '/alias/type/edit',
  '/alias/type/delete',
];

export { intercpeptorUrl, globalCacheUrl };
