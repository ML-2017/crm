/** 失败弹窗 */
export interface resultParams {
  /** 成功标题文字 */
  successTitle: string;
  /** 错误标题文字 */
  failTitle: string;
  /** 下载文件名 */
  downloadTitle: string;
  /** 下载失败接口地址 */
  url: string;
}

/** 结果数据 */
export interface resultData {
  /** 成功条数 */
  success_total: number;
  /** 失败条数 */
  fail_total: number;
  /** 失败城市 */
  failed_city?: string;
}
