import {
  Component,
  OnInit,
  Injector,
  ViewChild,
  ViewContainerRef,
  ComponentRef,
  OnDestroy,
} from '@angular/core';
import { SettlementApplyBgzService } from '../../../../service/settlement-bgz.service';
import { ViewBasis } from '../../../view-basis';
import { STChange } from '@delon/abc';
import { deepGet } from '@delon/util';
import { CommonService } from '../../../../service/common.service';
import { FlowService } from '../../../../service/flow.service';
import { SettlementApplyBgzEditComponent } from '../edit/edit.component';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { JbbPrint } from '../../../../shared/prints-tpl/js-jbb/jbb.print';
import { SettlementApplyBgzFhdDetailComponent } from '../fhd-detail/fhd-detail.component';
import { SettlementApplyBgzCostDetailComponent } from '../cost-detail/cost-detail.component';
import { SettlementApplyBgzPayDetailComponent } from '../pay-detail/pay-detail.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { SettlementApplyBgzEditReserveComponent } from '../edit-reserve/edit-reserve.component';

@Component({
  selector: 'app-settlement-apply-bgz-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.component.less'],
})
export class SettlementApplyBgzViewComponent extends ViewBasis
  implements OnInit, OnDestroy {
  record: any = {};
  i: any;
  /** 当前激活的Tab面板的序列号 */
  tabIndex: number = 0;
  /** 发货单明细实例 */
  fhdDtlInstance: ComponentRef<SettlementApplyBgzFhdDetailComponent> = null;
  /** 当月费用明细表实例 */
  costDtlInstance: ComponentRef<any> = null;
  /** 支出明细表实例 */
  payDtlInstance: ComponentRef<any> = null;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;

  /** 审批流数据 */
  flowData: Flows;
  /**计时器 */
  timer: any = null;

  @ViewChild('fhdDtl', { read: ViewContainerRef, static: false })
  fhdDtl: ViewContainerRef;
  @ViewChild('costDtl', { read: ViewContainerRef, static: false })
  costDtl: ViewContainerRef;
  @ViewChild('payDtl', { read: ViewContainerRef, static: false })
  payDtl: ViewContainerRef;

  constructor(
    private _injector: Injector,
    private _flowService: FlowService,
    private _commonService: CommonService,
    private _settlementApplyBgzService: SettlementApplyBgzService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }
  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    {
      title: '部门',
      index: 'dept_name',
      render: 'dept',
      optional: this.record.id,
    },
    { title: '本单结算差额', index: 'order_diff_money' },
    { title: '费用支持', index: 'support_fee' },
    {
      title: '费用支持备注',
      index: 'support_fee_remark',
      render: 'support_fee_remark',
    },
    { title: '本月结算余额', index: 'month_balance' },
    { title: '上月止结算余额', index: 'remain_balance' },
    { title: '本月支出', index: 'month_pay' },
    { title: '累计结算余额', index: 'total_balance' },
    { title: '备注', index: 'remark', render: 'remark' },
    { title: '结算日期', index: 'created_at' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
  ];
  /** 扣除项目 */
  deductColumns: SVColumn[] = [
    { title: '扣除发货未回款', index: 'uncollected_money' },
    {
      title: '扣除发货未回款备注',
      index: 'uncollected_money_remark',
      render: 'uncollected_money_remark',
    },
    { title: '应扣除提成', index: 'commission' },
    {
      title: '应扣除提成备注',
      index: 'commission_remark',
      render: 'commission_remark',
    },
    { title: '其他', index: 'other_fee' },
    {
      title: '其他备注',
      index: 'other_fee_remark',
      render: 'other_fee_remark',
    },
    {
      title: '承兑回款',
      index: 'receivable_money',
      render: 'receivable_money',
    },
    { title: '承兑手续费', index: 'service_fee' },
    { title: '价税合计', index: 'total_isum' },
    { title: '税额', index: 'total_tax_money' },
    { title: '当月费用', index: 'month_dept_fee' },
  ];

  /**预留 */
  reserveColumns: SVColumn[] = [
    { title: '预留业务员', index: 'reserve_operator', render: 'reserve_operator' },
    { title: '预留票折', index: 'reserve_ticket_discount' },
    { title: '预留票折税额', index: 'reserve_tax_amount' },
    { title: '预留票折总计', index: 'reserve_amount' },
  ];

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];

  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'updater.id' },
    { title: '姓名', index: 'updater.name' },
    { title: '部门', index: 'updater.dept_name' },
  ];

  /**
   * 获取审批流数据
   */
  fetchFlowData(): void {
    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (
      deepGet(this.i, '_flow.status') != 0 &&
      deepGet(this.i, '_flow.record_id') != null
    ) {
      this._flowService
        .flowCheckData({ flow_id: 7, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
  }

  ngOnInit(): void {
    this.initHttpRequest(0, () => {
      this.fetchFlowData();
    });
  }

  ngOnDestroy(): void {
    if (this.fhdDtlInstance) {
      this.fhdDtlInstance.destroy();
    }
    if (this.costDtlInstance) {
      this.costDtlInstance.destroy();
    }
    if (this.payDtlInstance) {
      this.payDtlInstance.destroy();
    }
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat'} str 可选
   */
  flowCheck(): void {
    this.refresh();
    this.dataSend.notify('settlementResBgz');
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService
      .startFlow({ flow_id: 7, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
          this.dataSend.notify('settlementResBgz');
        }
      });
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
    this.dataSend.notify('settlementResBgz');
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(
        SettlementApplyBgzEditComponent,
        { record: this.record },
        { size: 'md' },
      )
      .subscribe(bool => {
        if (bool) {
          this.refresh();
          this.dataSend.notify('settlementResBgz');
        }
      });
  }

  /** 编辑预留 */
  editReserve(e): void {
    e.stopPropagation();
    this.modal.create(SettlementApplyBgzEditReserveComponent, {
      i: {
        id: 0, reserve_operator_id: this.i.reserve_operator_id,
        operator: this.i.reserve_operator, reserve_ticket_discount: this.i.reserve_ticket_discount
      }, record: this.i
    }, { size: 'md' }).subscribe((bool) => {
      if (bool) {
        this.refresh();
      }
    });
  }

  /** 上传附件 */
  basicUpload(e): void {
    e.stopPropagation();
    const f = transformUploadFile(deepGet(this.i, 'attach_files'));
    this.modal
      .createStatic(
        AttachUploadComponent,
        {
          pkid: deepGet(this.i, 'id'),
          opid: '70001',
          fileLists: f /*fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => {
        this.refresh();
        this.dataSend.notify('settlementResBgz');
      });
  }

  /**
   * 查看协议附件
   * @param {any[]} files 附件列表
   */
  viewAttach(files: any[], i, file: any): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
    if (files.length != this.imagesList.length) {
      const matchedFile = this.imagesList.findIndex(
        img => img.title === file.file_name,
      );
      this.initImagesIndex = matchedFile !== -1 ? matchedFile : 0; // 如果没有找到，默认赋值为0
    }
  }
  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }

  /** 打印 */
  printer(item): void {
    this.modal
      .createStatic(
        JbbPrint,
        { extraData: item, printParams: { type: 2, model_id: item.id } },
        {
          size: 'md',
          modalOptions: { nzTitle: `打印-结算申请单:#${item.id}` },
        },
      )
      .subscribe();
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.flowData = null;
    this.initHttpRequest(0, () => {
      this.fetchFlowData();
    });
  }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(`/deposit/apply/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `结算单(${res.data.prev})(包干制)`;
            }
          });
          this.record.id = res.data.prev;
          this.refresh();
        }
      });
  }

  /** 下一条 */
  next(): void {
    this._commonService
      .onPage(`/deposit/apply/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `结算单(${res.data.next})(包干制)`;
            }
          });
          this.record.id = res.data.next;
          this.refresh();
        }
      });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(id?: number, callback?: Function): Promise<any> {
    this.updatedUrlParams(`/settlement-bgz/apply/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `JS申请-包干制(${this.record.id})`;
    }

    // 查看
    this.i = await this._settlementApplyBgzService
      .view(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          // 发货明细
          if (this.fhdDtl && this.fhdDtl.get(0) == null) {
            this.fhdDtlInstance = this.fhdDtl.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyBgzFhdDetailComponent,
              ),
            );
            this.fhdDtlInstance.instance.record = res.data;
            this.fhdDtlInstance.instance.listQueryParams = {
              deposit_id: this.record.id,
            };
            this.fhdDtlInstance.instance.onUpdateChange.subscribe(() => {
              this.initHttpRequest();
              this.dataSend.notify('settlementResBgz');
            });
          }
          // 费用明细
          if (this.costDtl && this.costDtl.get(0) == null) {
            this.costDtlInstance = this.costDtl.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyBgzCostDetailComponent,
              ),
            );
            this.costDtlInstance.instance.record = res.data;
            this.costDtlInstance.instance.listQueryParams = {
              deposit_id: this.record.id,
            };
            this.costDtlInstance.instance.onUpdateChange.subscribe(() => {
              this.refresh();
              this.dataSend.notify('settlementResBgz');
            });
          }
          // 支出明细
          if (this.payDtl && this.payDtl.get(0) == null) {
            this.payDtlInstance = this.payDtl.createComponent(
              this.factoryResolver.resolveComponentFactory(
                SettlementApplyBgzPayDetailComponent,
              ),
            );
            this.payDtlInstance.instance.record = res.data;
            this.payDtlInstance.instance.listQueryParams = {
              deposit_id: this.record.id,
            };
            this.payDtlInstance.instance.onUpdateChange.subscribe(() => {
              this.refresh();
              this.dataSend.notify('settlementResBgz');
            });
          }
          //判断计算状态
          if (res.data.is_allocation === 1) {
            this.timer = setInterval(() => {
              this._settlementApplyBgzService.view(this.record.id).subscribe((res) => {
                if (res.code === 0) {
                  if (res.data.is_allocation !== 1) {
                    clearInterval(this.timer);
                    this.refresh()
                  }
                }
              });
            }, 10000);
          }
        }, 1);
        return res.data;
      })
      .catch(error => console.error(error));

    if (typeof callback === 'function') {
      callback();
    }
  }

  /** 承兑回款查看明细 */
  viewPage(item): void {
    this.router.navigate(['/recognition/honorcheckitem'], {
      queryParams: {
        sys_company_id: item.sys_company_id,
        jy_date_from: `${item.year}-${item.month}-01`,
        jy_date_to: `${item.year}-${item.month}-31`,
        dept_id: item.dept_id,
      },
    });
    setTimeout(() => {
      this.router.navigate(['/transfers/customer-payment'], {
        queryParams: {
          dk_type: 2,
          sys_company_id: item.sys_company_id,
          dept_id: item.dept_id,
          created_at_from: `${item.year}-${item.month}-01`,
          created_at_to: `${item.year}-${item.month}-31`,
        },
      });
    }, 100);
  }
}
