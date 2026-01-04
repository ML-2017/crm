import { Component, OnInit, ViewChild } from '@angular/core';
import { LodopService, Lodop, STColumn, STComponent } from '@delon/abc';
import { SalereqService } from '../../../../service/salereq.service';
import { UFService } from '../../../../service/uf.service';
@Component({
  selector: 'fs-print',
  templateUrl: './print.component.html',
  styleUrls: ['./print.component.less'],
})
export class PrintContractComponent implements OnInit {
  record: any;
  /** 打印记录接口地址 */
  printUrl: string = '/print_log/list';
  /** 打印记录请求参数 */
  printParams: any;
  /** 个人设置参数 */
  setParams: any;
  /** 加载动画 */
  loading: boolean = true;
  /** 是否已经成功加载Lodop */
  isLoadLodop: boolean;
  /** 打印数据 */
  data: any[] = [];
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

  allTotal = 0;

  printColumns: STColumn[] = [
    { title: '打印日期', index: 'created_at' },
    { title: '打印人', index: 'creator.name' },
  ];

  @ViewChild('print_st', { static: true }) print_st: STComponent;

  constructor(
    public lodopSrv: LodopService,
    private _salereqService: SalereqService,
    private _ufService: UFService,
  ) {}

  ngOnInit(): void {
    this.allTotal = Number(this.record.total);
    // 查询细单记录
    this._salereqService
      .getDtlData({ sale_request_id: this.record.id, pi: 1, ps: 999 })
      .subscribe(res => {
        if (res.code === 0) {
          this.loading = false;
          res.data.forEach(ele => {
            ele.notTaxPrice = (ele.total / 1.13).toFixed(2);
          });
          this.data = res.data;
          if (this.setParams.zhekoue == 1) {
            this.allTotal = Number(
              (this.allTotal - Number(this.setParams.zhekouedu)).toFixed(2),
            );
          }

          if (res.count < 9) {
            for (let index = 0; index < 9 - res.count; index++) {
              this.data.push([]);
            }
          }
          if (this.data.length <= 0) {
            this.allTotal = null;
            this.data = [
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              9,
              10,
              11,
              12,
              13,
              14,
              15,
              16,
              17,
              18,
              19,
              20,
            ];
          }
        }
      });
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
    if (this.paperSize === 'a5') {
      LODOP.SET_PRINT_PAGESIZE(0, '215mm', '140.5mm', '');
    } else {
      LODOP.SET_PRINT_PAGESIZE(2, '210mm', '297mm', '');
    }
    LODOP.ADD_PRINT_TABLE(
      10,
      10,
      '98%',
      '98%',
      document.getElementById('print-tpl-head').innerHTML,
    );
    LODOP.ADD_PRINT_TABLE(
      0,
      0,
      '98%',
      '98%',
      document.getElementById('print-tpl-body').innerHTML,
    );
    LODOP.SET_PRINT_STYLEA(0, 'LinkedItem', -1);
    LODOP.SET_PRINT_STYLEA(0, 'Top2Offset', -144);
    LODOP.SET_PRINT_MODE('FULL_WIDTH_FOR_OVERFLOW', 1);
    LODOP.ADD_PRINT_HTM(
      10,
      700,
      80,
      20,
      `
            页码: <font style='font-size:12px'><span tdata='pageNO'>##</span>/<span tdata='pageCount'>##</span></font>
        `,
    );
    LODOP.SET_PRINT_STYLEA(0, 'ItemType', 1);

    if (LODOP.CVERSION) {
      LODOP.On_Return = (TaskID, Value) => {
        if (Value) {
          this.loading = false;
          // 创建打印日志
          if (!isPrivew && this.record && this.record.id) {
            this._salereqService
              .createPrintLog({ type: 1, model_id: this.record.id })
              .subscribe(res => {
                if (res.code === 0) {
                  this.print_st.load();
                }
              });
          }
        }
      };

      isPrivew ? LODOP.PREVIEW() : LODOP.PRINT();
    }
  }
}
