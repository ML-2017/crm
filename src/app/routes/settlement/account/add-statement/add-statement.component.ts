import { Component, OnInit, Injector, ViewChild, ViewContainerRef, ComponentRef, Input, Output, EventEmitter } from '@angular/core';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { NzModalRef, NzMessageService, NzModalService } from 'ng-zorro-antd';
import { SettlementAccountFlowComponent } from '../flow/flow.component';
import { SettlementAccountStatementAccountComponent } from '../statement-account/statement-account.component';
import { SettlementAccountAffirmCostComponent } from '../affirm-cost/affirm-cost.component';
import { SettlementApplyAccountPayeeDetailListComponent } from '../payee-detail/list.component';
import { SettlementApplyService } from '../../../../service/settlement.service';
import { deepGet } from '../../../../utils/utils-function';
@Component({
  selector: 'app-settlement-account-add-statement',
  templateUrl: './add-statement.component.html',
  styles: [`
    .flex {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  `]
})
export class SettlementAccountAddStatementComponent extends TableBasis implements OnInit {
  Visible: boolean = true;
  //窗口宽度
  width: number = 1400;
  isFullScreen: boolean = false;
  @Input() isVisible: boolean = false;
  //请求参数
  @Input() record: any = {};
  //请求参数
  @Input() flowData: any[] = [];
  //关闭事件
  @Output() isVisibleChange: EventEmitter<boolean> = new EventEmitter<boolean>();
  current: number = 0;
  // record: any
  // flowData: any[] = [];
  searchSchema: SFSchema = { properties: {} };
  btnLoading: boolean = false;
  /** 流向实例 */
  flowListInstance: ComponentRef<SettlementAccountFlowComponent>;
  /** 流向 */
  @ViewChild('flowList', { read: ViewContainerRef, static: false })
  flowList: ViewContainerRef;
  selectFlowItem: any;
  /** 结算细单实例 */
  statementAccountInstance: ComponentRef<SettlementAccountStatementAccountComponent>;
  /** 结算细单 */
  @ViewChild('statementAccount', { read: ViewContainerRef, static: false })
  statementAccount: ViewContainerRef;
  statementAccountItem: any;
  statementAccountJsAmountTotal: any;
  /**确认扣点/费用 */
  pointsChargesInstance: ComponentRef<SettlementAccountAffirmCostComponent>;
  @ViewChild('pointsCharges', { read: ViewContainerRef, static: false })
  pointsCharges: ViewContainerRef;
  pointsChargesForm: any
  /** 收款人 */
  payeeDetailInstance: ComponentRef<SettlementApplyAccountPayeeDetailListComponent>;
  @ViewChild('payeeDetail', { read: ViewContainerRef, static: false })
  payeeDetail: ViewContainerRef;
  payeeDetailItem: any

  constructor(private _injector: Injector,
    // private nzmodal: NzModalRef,
    private msg: NzMessageService,
    private _modalService: NzModalService,
    private _settlementApplyService: SettlementApplyService,
  ) {
    super(_injector);
  }


  ngOnInit(): void {
    setTimeout(() => {
      if (this.flowList && this.flowList.get(0) == null) {
        const injector = Injector.create({
          providers: [
            { provide: NzModalRef, useValue: {} }
          ],
          parent: this._injector
        });

        this.flowListInstance = this.flowList.createComponent(
          this.factoryResolver.resolveComponentFactory(
            SettlementAccountFlowComponent,
          ),
          0,
          injector
        );
        this.flowListInstance.instance.record = this.record;
        this.flowListInstance.instance.flowData = this.flowData;
      }
    });
  }

  /**
   * 获取标题
   */
  getTitle(): string {
    switch (this.current) {
      case 0:
        return '调整流向';
      case 1:
        return '生成结算细单';
      case 2:
        return '确认扣点/费用';
      case 3:
        return '选择收款人';
      default:
        return '';
    }
  }

  /**
   * 上一步
   * @param {number} index
   */
  prev(index: number): void {
    this.current = index;
  }
  /**
   * 下一步
   * @param {number} index
   */
  next(index: number): void {
    const injector = Injector.create({
      providers: [
        { provide: NzModalRef, useValue: {} }
      ],
      parent: this._injector
    });
    let generateCode = this.flowListInstance.instance.generateCode;
    if (index == 1) {
      this.selectFlowItem = this.flowListInstance.instance.getJsQtyData()
      //保存第一步流向数据
      let flowItem = this.flowListInstance.instance.getJsQtyData().map(item => ({
        drug_flow_formal_id: item.flow_id,
        sale_request_id: item.sale_request_id,
        js_qty: item.js_qty,
        sale_record_dtl_id: deepGet(item, 'sale_record_dtl.id'),
        sale_record_id: deepGet(item, 'sale_record_dtl.sale_record_id'),
        agreement_id: deepGet(item, 'agreement.id'),
        delivery_cg_price: item.delivery_cg_price,
        price_1: deepGet(item, 'sale_record_dtl.price_1')
      }));
      this.btnLoading = true;
      this._settlementApplyService.generateSettlementByFlow({ code: generateCode, data: flowItem }).subscribe((res) => {
        if (res.code === 0) {
          this.btnLoading = false;
          this.current = index;
          if (this.statementAccount) {
            if (this.statementAccount.get(0) == null) {
              this.statementAccountInstance = this.statementAccount.createComponent(
                this.factoryResolver.resolveComponentFactory(
                  SettlementAccountStatementAccountComponent,
                ),
                0,
                injector
              );
            }
            this.statementAccountInstance.instance.listQueryParams = this.statementAccountInstance.instance.STConfig.req.params = {
              code: generateCode
            };

            this.statementAccountInstance.instance.st.load(1, this.statementAccountInstance.instance.STConfig.req.params);
          }
        } else {
          this.btnLoading = false;
        }
      });
    } else if (index == 2) {
      this.statementAccountItem = this.statementAccountInstance.instance.st._data;
      this.statementAccountJsAmountTotal = this.statementAccountInstance.instance.js_amount_total
      if (this.pointsCharges) {
        if (this.pointsCharges.get(0) == null) {
          this.pointsChargesInstance = this.pointsCharges.createComponent(
            this.factoryResolver.resolveComponentFactory(
              SettlementAccountAffirmCostComponent,
            ),
            0,
            injector
          );
        }
        let restParams = {
          promoter_id: deepGet(this.flowData[0], 'promoter.id'),
          sys_company_id: deepGet(this.record, 'sys_company_id'),
          dept_id: this.settingsService.user.dept_id
        }
        this.pointsChargesInstance.instance.restParams = restParams
        this.pointsChargesInstance.instance.record = this.statementAccountItem;
        this.pointsChargesInstance.instance.statementAccountJsAmountTotal = this.statementAccountJsAmountTotal;
        this.pointsChargesInstance.instance.validateForm.patchValue({
          fy_type: null, // 费用形式
          fy_kd: 0, // 费用形式扣点
          zdzf_type: null, // 杂费扣除方式
          zdzf_kd: 0, // 杂费扣点
          js_total: this.statementAccountJsAmountTotal, // 本单金额
          fee_gl: 0, // 管理费
          bc_amount: 0, // 补充金额
          rest_history_total: 0, // 历史尾款
          payable_history_total: 0, // 可付历史尾款
          summary_total: this.statementAccountJsAmountTotal, // 最终金额
          round_total: 0, // 结算金额取整
          pay_total: 0, // 共付金额
          rest_total: 0, // 本单尾款
          entry_rest_total: 0, // 本单入账尾款
          pay_reason: null, // 付款原因
          memo: null, // 备注
        });
      }
      this.current = index;
    } else if (index == 3) {
      this.pointsChargesForm = this.pointsChargesInstance.instance.validateForm.value;
      if (this.pointsChargesForm.round_total > this.pointsChargesForm.summary_total) {
        this.msg.error('JS金额取整不能大于最终金额,请调整！');
        return;
      }
      const fields = [
        { field: 'fy_type', message: '费用形式不能为空' },
        { field: 'fy_kd', message: '费用形式扣点不能为空' },
        { field: 'zdzf_type', message: '扣除方式不能为空' },
        { field: 'zdzf_kd', message: '杂费扣点不能为空' },
        { field: 'round_total', message: 'JS金额取整不能为空' }
      ];
      for (const { field, message } of fields) {
        if (this.pointsChargesForm[field] == null || this.pointsChargesForm[field] == undefined) {
          this.msg.error(message);
          return;
        }
      }
      if (this.payeeDetail) {
        if (this.payeeDetail.get(0) == null) {
          this.payeeDetailInstance = this.payeeDetail.createComponent(
            this.factoryResolver.resolveComponentFactory(
              SettlementApplyAccountPayeeDetailListComponent,
            ),
            0,
            injector
          );
        }
        this.payeeDetailInstance.instance.record = this.pointsChargesForm;
        this.payeeDetailInstance.instance.listQueryParams = this.payeeDetailInstance.instance.STConfig.req.params = {
          code: generateCode
        };
        this.payeeDetailInstance.instance.st.load(1, this.payeeDetailInstance.instance.STConfig.req.params);
      }
      this.current = index;
    }

  }

  /**
   * 保存单据
   */
  save(): void {
    let code = this.flowListInstance.instance.generateCode;
    let promoter_id = deepGet(this.flowData[0], 'promoter.id');
    let sys_company_id = deepGet(this.record, 'sys_company_id');
    let params = {
      code,
      promoter_id,
      sys_company_id,
      ...this.pointsChargesForm
    };
    this.btnLoading = true;
    this._settlementApplyService.generateSettlement(params).subscribe((res) => {
      if (res.code === 0) {
        this.handleCancel(true);
        this.actionModalMsg(res.data.id, '保存成功', res.data.messages);
      } else {
        this.btnLoading = false;
      }
    });
  }
  /**
   * 关闭模态框
   */
  handleCancel(isSave?: boolean): void {
    this.isVisibleChange.emit(isSave);
  }
  /**
   * 全屏/退出全屏
   */
  fullScreen(): void {
    this.isFullScreen = !this.isFullScreen;
    //获取窗口宽高
    const width = window.innerWidth;
    this.width = this.isFullScreen ? width : 1400;
  }
  /**
* 操作成功后模态框信息交互
* @param {number} id 销售单ID
* @param {string} title 模态框标题
* @param {any} msgList 模态框内容
*/
  actionModalMsg(id: number, title, msgList): void {
    if (!id) return;
    let showMsg = ''
    showMsg = `<b>是否打开-#${id}?</b>`
    this._modalService.confirm({
      nzTitle: `<i>${title}</i>`,
      nzContent: showMsg,
      nzBodyStyle: { padding: '32px 32px 24px' },
      nzOnCancel: () => { },
      nzOnOk: () => {
        this.router.navigate(['/settlement/apply', id]);
      },
      nzOkText: '打开',
      nzCancelText: '返回列表',
    });
  }
}
