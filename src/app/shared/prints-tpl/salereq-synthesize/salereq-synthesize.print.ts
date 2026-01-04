import { Component, ViewChild, Injector, Input, OnInit } from '@angular/core';
import { BasePrint } from '../base.print';

import { TransfersService } from '../../../service/transfers.service';
import { logoBase64 } from '../base64';

/**===================================== 金蓓贝事业部*年*月推广服务费结算表(打印) ======================================= */

@Component({
    templateUrl: './salereq-synthesize.print.html',
    styleUrls: ['./salereq-synthesize.print.less'],
})
export class SalereqSynthesizePrint extends BasePrint implements OnInit {
    /** 额外数据 */
    @Input() extraData: any = null;
    /** 打印数据 */
    @Input() data: any;
    /** 纸张大小 */
    paperSize: string = 'a5';
    textArr = [0, 1, 2, 3]

    @ViewChild('printTplBody', { static: true }) printTplBody: any;
    @ViewChild('printTplBody1', { static: true }) printTplBody1: any;
    @ViewChild('printTplBody2', { static: true }) printTplBody2: any;

    constructor(
        protected _injector: Injector,
        public transfersService: TransfersService) {
        super(_injector);
    }

    ngOnInit(): void { }

    /**
     * 打印
     * @param {boolean} isPrivew 是否是预览模式
     */
    print(isPrivew: boolean = false): void {
        this.textArr.forEach(ele => {
            this.loading = true;
            const LODOP = this.lodop!;
            LODOP.PRINT_INIT('');
            if (this.paperSize === 'a5') {
                LODOP.SET_PRINT_PAGESIZE(2, '148mm', '210mm', '');
            } else {
                LODOP.SET_PRINT_PAGESIZE(1, '210mm', '297mm', '');
            }
            LODOP.SET_SHOW_MODE('LANDSCAPE_DEFROTATED', 1);
            if (this.isCompanyFs(this.data)) {
                LODOP.ADD_PRINT_IMAGE(24, 24, 120, 31, logoBase64);
            }
            LODOP.SET_PRINT_STYLEA(0, "Stretch", 2);
            LODOP.SET_PRINT_STYLEA(0, 'ItemType', 1);
            LODOP.SET_PRINT_STYLEA(0, 'Stretch', 2);
            LODOP.SET_PRINT_STYLE('FontSize', 14);
            LODOP.SET_PRINT_STYLE('FontName', '黑体');
            if (ele == 0) {
                LODOP.ADD_PRINT_TABLE(0, 0, '100%', '100%', this.printTplBody.nativeElement.innerHTML);
            }
            if (ele == 1) {
                LODOP.ADD_PRINT_TABLE(0, 0, '100%', '100%', this.printTplBody1.nativeElement.innerHTML);
            }
            if (ele == 2) {
                LODOP.ADD_PRINT_TABLE(0, 0, '100%', '100%', this.printTplBody2.nativeElement.innerHTML);
            }
            // LODOP.ADD_PRINT_TABLE(0, 0, '100%', '100%', this.printTplBody2.nativeElement.innerHTML);
            LODOP.SET_PRINT_MODE('FULL_WIDTH_FOR_OVERFLOW', 0);
            LODOP.ADD_PRINT_HTM(10, 1000, 80, 20, `
        页码: <font style='font-size:12px'><span tdata='pageNO'>##</span>/<span tdata='pageCount'>##</span></font>
    `);
            LODOP.SET_PRINT_STYLEA(0, 'ItemType', 1);

            if (LODOP.CVERSION) {
                LODOP.On_Return = (TaskID, Value) => {
                    this.loading = false;
                    if (Value != '' && Value != '0') {
                        // 创建打印日志
                        if (this.printParams) {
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
        });
    }
}
