import { Component, OnInit, ViewChild } from '@angular/core';
import { LodopService, Lodop } from '@delon/abc';

@Component({
  selector: 'app-logistics-management-print-handover',
  templateUrl: './print.component.html',
  styleUrls: ['./print.component.less'],
})
export class LogisticsManagementPrintHandoverComponent implements OnInit {
  /** 加载动画 */
  loading: boolean = true;
  /** 是否已经成功加载Lodop */
  isLoadLodop: boolean;
  /** 物流交接单数据 */
  data: any = {}
  /** 打印设备列表 */
  pinters: any[] = [];
  /** 当前选择设备 */
  papers: string[];
  /** 错误 */
  error: boolean = false;
  /** lodop实例 */
  lodop: Lodop | null = null;
  /** 纸张大小 */
  paperSize: string = 'a4';
  @ViewChild('printTplBody', { static: true }) printTplBody: any;

  constructor(
    public lodopSrv: LodopService,
  ) { }

  ngOnInit(): void {
    this.lodopSrv.lodop.subscribe(lodops => {
      if (!lodops.ok) {
        this.error = true;
        return;
      }
      // 已成功加载Lodop
      this.isLoadLodop = true;
      this.loading = false;
      // 获取打印机列表
      this.pinters = this.lodopSrv.printer;
      this.lodop = lodops.lodop as Lodop;
    });
  }

  /**
   * 解析杂乱格式的电话号码，拆分后每行显示一个（自动识别所有分隔符）
   * @param {string} phoneStr - 原始杂乱电话字符串
   * @returns {string} 处理后的换行电话字符串（空值返回空）
   */
  formatPhoneWithBr(phoneStr: string): string {
    // 1. 空值保护：null/undefined/非字符串直接返回空
    if (!phoneStr || typeof phoneStr !== 'string') {
      return '';
    }

    // 2. 统一替换所有分隔符为/：匹配 多空格、顿号、逗号、/
    const unifiedStr = phoneStr
      .trim() // 去除首尾空白
      .replace(/\s+|、|,|\/+/g, '/'); // 把 多空格、顿号、逗号、任意数量/ 都换成单个/

    // 3. 按/拆分数组，过滤空值（避免拆分后出现空字符串）
    const phoneList = unifiedStr.split('/').filter(phone => phone.trim() !== '');

    // 4. 对每个号码做最后清理（去除首尾残留空白）
    const cleanPhoneList = phoneList.map(phone => phone.trim());

    // 5. 根据场景返回换行格式
    const lineBreak = '\n'
    return cleanPhoneList.join(lineBreak) || '无有效联系方式';
  }

  changePinter(name: string) {
    this.papers = this.lodop!.GET_PAGESIZES_LIST(name, '\n').split('\n');
  }

  /**
   * 打印
   * @param {boolean} isPrivew 是否是预览模式
   */
  print(isPrivew: boolean = false): void {
    this.loading = true;
    const LODOP = this.lodop!;
    LODOP.PRINT_INIT('');
    LODOP.SET_PRINT_PAGESIZE(1, '210mm', '297mm', '');

    const tableMaxHeight = '240mm';
    const tableTop = 10;

    LODOP.ADD_PRINT_TABLE(
      tableTop,
      20,
      '98%',
      tableMaxHeight,
      this.printTplBody.nativeElement.innerHTML,
    );

    // 启用LinkedItem，使表格可以跨页显示
    LODOP.SET_PRINT_STYLEA(0, 'LinkedItem', -1);

    LODOP.SET_PRINT_MODE('FULL_WIDTH_FOR_OVERFLOW', 1);

    LODOP.ADD_PRINT_HTM(
      10,
      700,
      80,
      20,
      `
            <font style='font-size:12px'>页码: <span tdata='pageNO'>##</span>/<span tdata='pageCount'>##</span></font>
        `,
    );

    LODOP.SET_PRINT_STYLEA(0, 'ItemType', 1);

    if (LODOP.CVERSION) {
      LODOP.On_Return = (TaskID, Value) => {
        if (Value) {
          this.loading = false;
        }
      };

      isPrivew ? LODOP.PREVIEW() : LODOP.PRINT();
    }
  }
}
