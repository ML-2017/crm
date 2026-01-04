import { Component, OnInit, ViewChild } from '@angular/core';
import { LodopService, Lodop, STColumn, STComponent } from '@delon/abc';
import { join, get } from 'lodash';
import { SalereqService } from '../../../../service/salereq.service';

@Component({
  selector: 'fs-print',
  templateUrl: './print.component.html',
  styleUrls: ['./print.component.less'],
})
export class PrintComponent implements OnInit {
  record: any;
  codeValue: string = ''
  /** 主单数据 */
  mainData: any = {};
  /** 打印记录接口地址 */
  printUrl: string = '/print_log/list';
  /** 打印记录请求参数 */
  printParams: any;
  /** 加载动画 */
  loading: boolean = true;
  /** 是否已经成功加载Lodop */
  isLoadLodop: boolean;
  /** 销售单明细数据 */
  dtlData: any = [];
  /** 打印设备列表 */
  pinters: any[] = [];
  /** 当前选择设备 */
  papers: string[];
  /** 错误 */
  error: boolean = false;
  /** lodop实例 */
  lodop: Lodop | null = null;
  /** 纸张大小 */
  paperSize: string = 'a5';
  /** 总总量 */
  totalWeight: number = 0;
  /** 总体积 */
  totalVolume: number = 0;
  printColumns: STColumn[] = [
    { title: '打印日期', index: 'created_at' },
    { title: '打印人', index: 'creator.name' },
  ];

  @ViewChild('print_st', { static: true }) print_st: STComponent;

  constructor(
    public lodopSrv: LodopService,
    private _salereqService: SalereqService,
  ) { }

  ngOnInit(): void {
    this.codeValue = String(this.record.id)
    this._salereqService.view(this.record.id).subscribe((res) => {
      if (res.code === 0) {
        const qriousImg: any = document.getElementById('qriousImg');
        const img = qriousImg.getElementsByTagName('img')[0];
        const url: any = img.getAttribute('src');
        this.mainData = res.data;
        this.mainData.imgSrc = url
        // 查询细单记录
        this._salereqService
          .getDtlPrintList({ sale_request_id: this.record.id })
          .subscribe(res => {
            if (res.code === 0) {
              this.loading = false;
              this.dtlData = res.data;
              this.dtlData.forEach(ele => {
                this.totalWeight += Number(ele.sum_weight);
                this.totalVolume += Number(ele.sum_volume);
              });
            }
          });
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
   * 额度审批人, 逗号分割
   * @returns {string}
  */
  get edUsers(): string {
    const attr: any[] = get(this.mainData, 'flow_checkers.ed');
    if (Array.isArray(attr)) {
      return join(attr.map(m => m.name), ', ');
    }
    return '';
  }

  /** 审批 */
  get flowCheckerMsg(): string {
    if (Array.isArray(this.mainData.flow_memo) && this.mainData.flow_memo.length) {
      return join(this.mainData.flow_memo.map(m => `${m.memo}(${m.checker.name})`), '；');
    }
    return '';
  }

  /** 部门经理 */
  get deptManager(): string {
    if (this.mainData.flow_checkers) {
      return join(this.mainData.flow_checkers.dept.map(m => m.name), ',');
    }
    return '';
  }

  /** 营销中心 */
  get marketingCenter(): string {
    if (this.mainData.flow_checkers) {
      return join(this.mainData.flow_checkers.sale_center.map(m => m.name), ',');
    }
    return '';
  }

  /** 财务 */
  get finance(): string {
    if (this.mainData.flow_checkers) {
      let checkerList = []
      checkerList = checkerList.concat(this.mainData.flow_checkers.cw).concat(this.mainData.flow_checkers.jskj)
      return join(checkerList.map(m => m.name), ',');
    }
    return '';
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
      LODOP.SET_PRINT_PAGESIZE(1, '210mm', '297mm', '');
    }
    LODOP.ADD_PRINT_TABLE(
      40,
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
    LODOP.ADD_PRINT_IMAGE(30, 673, 80, 80, this.mainData.imgSrc);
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
