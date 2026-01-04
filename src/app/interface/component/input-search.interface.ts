/**
 * 模糊搜索接口定义
 */
export interface InputSearch {
  /** 占位符 */
  placeholder?: string;
  /** 是否开启自动搜索 */
  auto?: boolean;
  /** 高级查询按钮文字 */
  buttonText?: string;
  /** 输入间隔时间触发搜索 */
  debounce?: number;
  /** 模糊查询字段设置 */
  searchField?: string;
}
