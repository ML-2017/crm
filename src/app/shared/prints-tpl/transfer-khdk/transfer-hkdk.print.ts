import { Component, ViewChild, Injector, Input, OnInit } from '@angular/core';
import { BasePrint } from '../base.print';
import { base64Img, logoBase64 } from './base64';
import { TransfersService } from '../../../service/transfers.service';

/**===================================== 金蓓贝事业部*年*月推广服务费结算表(打印) ======================================= */

@Component({
    templateUrl: './transfer-hkdk.print.html',
    styleUrls: ['./transfer-hkdk.print.less'],
})
export class TransferHkdkPrint extends BasePrint implements OnInit {
    /** 额外数据 */
    @Input() extraData: any = null;
    /** 打印数据 */
    @Input() data: any[] = [{}];
    /** 是否客户到款通知单(目前此打印模板有客户到款通知模块及保证金明细模块在用), 此参数为[true]是客户到款通知, 为[false]是保证金明细 */
    // @Input() is_customer_no: boolean = false;
    /** 明细数据 */
    dtlData: any = {};
    /** 纸张大小 */
    paperSize: string = 'a5';

    @ViewChild('printTplHead', { static: true }) printTplHead: any;
    @ViewChild('printTplBody', { static: true }) printTplBody: any;

    constructor(
        protected _injector: Injector,
        public transfersService: TransfersService) {
        super(_injector);
    }

    ngOnInit(): void {
        // if (this.is_customer_no) {
        //     this.transfersService.getKdkDtlList({ main_id: this.extraData.id, pi: 1, ps: 99999 }).subscribe((res) => {
        //         if (res.code === 0) {
        //             this.dtlData = res.data;
        //         }
        //     });
        // }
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
            LODOP.SET_PRINT_PAGESIZE(2, '148mm', '210mm', '');
        } else {
            LODOP.SET_PRINT_PAGESIZE(1, '210mm', '297mm', '');
        }
        LODOP.SET_SHOW_MODE('LANDSCAPE_DEFROTATED', 1);
        if (this.extraData.sys_company_id == 1) {
            LODOP.ADD_PRINT_IMAGE(24, 24, 120, 31, logoBase64);
        }
        LODOP.SET_PRINT_STYLEA(0, "Stretch", 1);//(可变形)扩展缩放模式
        LODOP.ADD_PRINT_IMAGE(24, 650, 99, 43, base64Img);
        LODOP.SET_PRINT_STYLEA(0, 'Stretch', 2);
        LODOP.SET_PRINT_STYLE('FontSize', 14);
        LODOP.SET_PRINT_STYLE('FontName', '黑体');
        LODOP.ADD_PRINT_TABLE(40, 10, '98%', '98%', this.printTplHead.nativeElement.innerHTML);
        LODOP.ADD_PRINT_TABLE(0, 0, '98%', '98%', this.printTplBody.nativeElement.innerHTML);
        LODOP.SET_PRINT_STYLEA(0, 'LinkedItem', -1);
        LODOP.SET_PRINT_STYLEA(0, 'Top2Offset', -144);
        LODOP.SET_PRINT_MODE('FULL_WIDTH_FOR_OVERFLOW', 0);
        LODOP.ADD_PRINT_HTM(10, 1000, 80, 20, `
            页码: <font style='font-size:12px'><span tdata='pageNO'>##</span>/<span tdata='pageCount'>##</span></font>
        `);
        LODOP.SET_PRINT_STYLEA(0, 'ItemType', 1);

        if (LODOP.CVERSION) {
            if (!this.isLoop) {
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
            } else {
                // 创建打印日志
                this.loading = false;
                if (this.extraData && this.extraData.id) {
                    this.salereqService.createPrintLog(this.printParams).subscribe((res) => {
                        if (res.code === 0) {
                            this.print_st.load();
                        }
                    });
                }
            }
            isPrivew ? LODOP.PREVIEW() : LODOP.PRINT();
        }
    }
}
