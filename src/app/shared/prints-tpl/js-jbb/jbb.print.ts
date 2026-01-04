import { Component, Injector, Input, OnInit } from '@angular/core';
import { BasePrint } from '../base.print';
import { cloneDeep } from 'lodash';

/**===================================== 金蓓贝事业部*年*月推广服务费结算表(打印) ======================================= */

@Component({
  templateUrl: './jbb.print.html',
  styleUrls: ['./jbb.print.less'],
})
export class JbbPrint extends BasePrint implements OnInit {
  /** 额外数据 */
  @Input() extraData: any = null;
  /** 打印数据 */
  @Input() data: any[] = [{}];

  constructor(protected _injector: Injector) {
    super(_injector);
  }

  ngOnInit(): void {
    let item = cloneDeep(this.extraData)
    item.other_fee = (Number(item.other_fee) + Number(item.reserve_ticket_discount)).toFixed(2)
    this.extraData = item
  }

  /**
   * 打印
   * @param {boolean} isPrivew 是否是预览模式
   */
  print(isPrivew: boolean = false): void {
    this.loading = true;
    const LODOP = this.lodop!;
    LODOP.PRINT_INIT('');
    LODOP.SET_PRINT_PAGESIZE(0, '210mm', '297mm', '');
    if (this.isCompanyFs(this.extraData)) {
      LODOP.ADD_PRINT_IMAGE(4, 550, 170, 112, `<img src='./assets/print/jbb-sk.png'>`);
    }
    LODOP.SET_PRINT_STYLEA(0, 'Stretch', 2);
    LODOP.SET_PRINT_STYLE('FontSize', 14);
    LODOP.SET_PRINT_STYLE('FontName', '黑体');
    if (this.isCompanyFs(this.extraData)) {
      LODOP.ADD_PRINT_TEXT(10, 610, 170, 112, 'CW-R-002');
    }
    LODOP.ADD_PRINT_TABLE(40, 10, '98%', '98%', document.getElementById('print-tpl-head').innerHTML);
    LODOP.ADD_PRINT_TABLE(0, 0, '98%', '98%', document.getElementById('print-tpl-body').innerHTML);
    LODOP.SET_PRINT_STYLEA(0, 'LinkedItem', -1);
    LODOP.SET_PRINT_STYLEA(0, 'Top2Offset', -144);
    LODOP.SET_PRINT_MODE('FULL_WIDTH_FOR_OVERFLOW', 1);
    LODOP.ADD_PRINT_HTM(10, 700, 80, 20, `
            页码: <font style='font-size:12px'><span tdata='pageNO'>##</span>/<span tdata='pageCount'>##</span></font>
        `);
    LODOP.SET_PRINT_STYLEA(0, 'ItemType', 1);

    if (LODOP.CVERSION) {
      LODOP.On_Return = (TaskID, Value) => {
        this.loading = false;
        if (Value != '' && Value != '0') {
          // 创建打印日志
          if (this.extraData && this.extraData.id) {
            this.salereqService.createPrintLog(this.printParams).subscribe((res) => {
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
