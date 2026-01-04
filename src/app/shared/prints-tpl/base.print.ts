import { Injector, ComponentRef, ViewChild } from '@angular/core';
import { LodopService, Lodop, STColumn, STComponent } from '@delon/abc';
import { SalereqService } from '../../service/salereq.service';
import { format } from 'date-fns';
import { sumBy } from 'lodash';

export class BasePrint {
  /** 打印记录接口地址 */
  printUrl: string = '/print_log/list';
  /** 打印记录请求参数 */
  printParams: any = {};
  /** 打印记录实例 */
  private _printListInstance: ComponentRef<any> = null;
  /** 打印服务类 */
  lodopSrv: LodopService = null;
  /** lodop实例 */
  lodop: Lodop | null = null;
  /** 打印设备列表 */
  pinters: any[] = [];
  /** 当前选择设备 */
  papers: string[];
  /** 错误 */
  error: boolean = false;
  /** 加载动画 */
  loading: boolean = false;
  /** 是否已经成功加载Lodop */
  isLoadLodop: boolean = false;
  /** 服务类 */
  salereqService: SalereqService;
  // 打印记录栏目列配置
  printColumns: STColumn[] = [
    { title: '打印日期', index: 'created_at' },
    { title: '打印人', index: 'creator.name' },
  ];
  /** 是否循环打印 */
  isLoop: boolean;
  /** 日期格式化函数 */
  format: Function = format;

  @ViewChild('print_st', { static: true }) print_st: STComponent;

  constructor(protected _injector: Injector) {
    this.lodopSrv = this._injector.get(LodopService);
    this.salereqService = this._injector.get(SalereqService);

    this.lodopSrv.lodop.subscribe(lodops => {
      if (!lodops.ok) {
        this.error = true;
        return;
      }
      // 已成功加载Lodop
      this.isLoadLodop = true;
      // 获取打印机列表
      this.pinters = this.lodopSrv.printer;
      this.lodop = lodops.lodop as Lodop;
    });
  }

  /** 获取打印记录实例 */
  get printListInstance(): ComponentRef<any> {
    return this._printListInstance;
  }

  /** 是否方盛本部 */
  isCompanyFs(data: { [key: string]: any }): boolean {
    if (data.sys_company) {
      return data.sys_company.id === 1 || data.sys_company.name === 'FS';
    }
    return true;
  }

  /** 选择打印机 */
  changePinter(name: string) {
    this.papers = this.lodop!.GET_PAGESIZES_LIST(name, '\n').split('\n');
  }

  /**
   * 返回一个集合的总和
   * @param {any[]} array 统计源
   * @param {string} field 统计字段
   */
  sumTotal(array, field): string {
    return sumBy(array, o => {
      return parseFloat(o[field]);
    });
  }

  /** 打印日期 */
  get getPrintDate(): string {
    return format(new Date(), 'YYYY-MM-DD HH:mm');
  }
}
