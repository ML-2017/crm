import { Component, ViewChild, Injector, Input, OnInit } from '@angular/core';
import { BasePrint } from '../base.print';
import { base64Img, logoBase64 } from '../transfer-yxzk/base64';

/**===================================== 金蓓贝事业部*年*月推广服务费结算表(打印) ======================================= */

@Component({
    templateUrl: './transfer-bzjzhk.print.html',
    styleUrls: ['./transfer-bzjzhk.print.less'],
})
export class TransferBzjzhkPrint extends BasePrint implements OnInit {
    /** 额外数据 */
    @Input() extraData: any = null;
    /** 打印数据 */
    @Input() data: any[] = [{}];

    @ViewChild('printTplHead', { static: true }) printTplHead: any;
    @ViewChild('printTplBody', { static: true }) printTplBody: any;

    constructor(protected _injector: Injector) {
        super(_injector);
    }

    ngOnInit(): void { }

    /**
     * 打印
     * @param {boolean} isPrivew 是否是预览模式
     */
    print(isPrivew: boolean = false): void {
        this.loading = true;
        const LODOP = this.lodop!;
        LODOP.PRINT_INIT('');
        LODOP.SET_PRINT_PAGESIZE(0, '210mm', '297mm', '');
        LODOP.SET_SHOW_MODE('LANDSCAPE_DEFROTATED', 1);
        if (this.isCompanyFs(this.extraData)) {
            LODOP.ADD_PRINT_IMAGE(24, 24, 120, 31, logoBase64);
        }
        LODOP.SET_PRINT_STYLEA(0, "Stretch", 2);
        if (this.isCompanyFs(this.extraData)) {
            LODOP.ADD_PRINT_IMAGE(24, 580, 137, 90, base64Img);
        }
        LODOP.SET_PRINT_STYLEA(0, 'Stretch', 2);
        LODOP.SET_PRINT_STYLE('FontSize', 14);
        LODOP.SET_PRINT_STYLE('FontName', '黑体');
        if (this.isCompanyFs(this.extraData)) {
            LODOP.ADD_PRINT_TEXT(30, 532, 260, 112, 'CW-R-(P064-SOP011)-002');
        }
        LODOP.ADD_PRINT_TABLE(40, 10, '98%', '98%', this.printTplHead.nativeElement.innerHTML);
        LODOP.ADD_PRINT_TABLE(0, 0, '98%', '98%', this.printTplBody.nativeElement.innerHTML);
        LODOP.SET_PRINT_STYLEA(0, 'LinkedItem', -1);
        LODOP.SET_PRINT_STYLEA(0, 'Top2Offset', -144);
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
