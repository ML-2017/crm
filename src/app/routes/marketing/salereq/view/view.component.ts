import {
  Component,
  OnInit,
  Injector,
  ViewChild,
  ViewContainerRef,
  ComponentRef,
  OnDestroy,
} from '@angular/core';
import { STChange } from '@delon/abc';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ViewBasis } from '../../../view-basis';
import { transformBoolean } from '../../../../utils/utils-function';
import { deepGet } from '@delon/util';
import { MarketingSalereqEditComponent } from '../edit/edit.component';
import { SalereqService } from '../../../../service/salereq.service';
import { NzModalService } from 'ng-zorro-antd';
import { SalereqDtlForm } from '../../../../interface/from.interface';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { CommonService } from '../../../../service/common.service';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';
import { MarketingInvoiceListComponent } from '../../invoice/list/list.component';
import { PrintComponent } from '../print/print.component';
// import { DiscountSumDetailListComponent } from '../../../discount/sum-detail/list/list.component';
import { MarketingSalereqDiscountDetailComponent } from '../discount-detail/discount-detail.component';
import { MarketingSalereqDetailListComponent } from '../detail-list/detail-list.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { isObject } from 'util';
import { NzMessageService } from 'ng-zorro-antd';
import { PrintContractComponent } from '../print-contract/print.component';
import { DeployComponent } from '../deploy/deploy.component';
import { MarketingSalereqHxComponent } from '../hx/hx.component';
import { MarketingSalereqHxDataComponent } from '../hx-data/hx-data.component';
import { MarketingSalereqRepaymentListComponent } from '../repayment/repayment-list.component';
import { MarketingSalereqYsbOrderComponent } from '../ysb-order/ysb-order.component';

@Component({
  selector: 'app-marketing-salereq-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.component.less'],
  providers: [FullSpinService],
})
export class MarketingSalereqViewComponent extends ViewBasis
  implements OnInit, OnDestroy {
  record: any = {};
  params: any = {};
  i: any;
  isCareOf: Boolean = false;
  private careOfCheckTimer: any = null;
  private careOfCheckAttempts = 0;
  private readonly maxCareOfCheckAttempts = 5;
  private readonly careOfCheckDelay = 2000;

  /** 审批流数据 */
  flowData: Flows;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 当前标签页下标 */
  currentTabIndex: number = 0;
  /** 销售细单实例 */
  detailInstance: ComponentRef<MarketingSalereqDetailListComponent>;
  /** 发货单实例 */
  invoiceInstance: ComponentRef<MarketingInvoiceListComponent>;
  /** 票折明细实例 */
  discountDtlInstance: ComponentRef<MarketingSalereqDiscountDetailComponent>;
  exportUrl: string = '';
  /** 货款核销 */
  repaymentDtlInstance: ComponentRef<MarketingSalereqRepaymentListComponent>;
  /** 物流接口请求状态 */
  isLoadingWld: Boolean;
  //台账额度
  quotaData: any;
  // 销售细单
  @ViewChild('detailContainer', { read: ViewContainerRef, static: false })
  detailContainer: ViewContainerRef;
  // 从模板获取发货单视图容器
  @ViewChild('invoiceContainer', { read: ViewContainerRef, static: false })
  invoiceContainer: ViewContainerRef;
  // 票折明细
  @ViewChild('discountDtlContainer', { read: ViewContainerRef, static: false })
  discountDtlContainer: ViewContainerRef;
  // 货款核销
  @ViewChild('repaymentDtlContainer', { read: ViewContainerRef, static: false })
  repaymentDtlContainer: ViewContainerRef;

  constructor(
    private _injector: Injector,
    private _salereqService: SalereqService,
    private _flowService: FlowService,
    public fullSpinService: FullSpinService,
    private _commonService: CommonService,
    private _message: NzMessageService,
    private _modalService: NzModalService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }

  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '客户', index: 'customer', render: 'customer' },
    { title: '业务省份', index: 'customer.province_name' },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '配送公司', index: 'company.name', render: 'company' },
    { title: '收货地区', index: 'sendto_area' },
    { title: '收货人', index: 'sendto_name' },
    { title: '收货地址', index: 'sendto_address' },
    { title: '开票', index: 'invoice_need', render: 'invoice_need' },
    { title: '收货电话', index: 'sendto_phone' },
    { title: '商业入库地址', index: 'delivery_company_info.warehouse_address' },
    { title: '发货要求', index: 'sendto_require_name' },
    { title: '指定发货日期', index: 'design_sendto_date' },
    {
      title: '拼单送货上门', index: 'is_group_delivery',
      render: 'is_group_delivery',
    },
    { title: '资料随货', index: 'invoice_follow', render: 'invoice_follow' },
    { title: '发票类型', index: 'invoice_type_name', render: 'invoice_type_name' },
    { title: '发票收件人', index: 'contact_invoice.name' },
    { title: '联系电话', index: 'contact_invoice.phone' },
    { title: '邮箱', index: 'contact_invoice.email' },
    {
      title: '付款方式',
      index: 'payment_type_name',
      render: 'payment_type_name',
    },
    { title: '订单类型', index: 'type_name', render: 'type' },
    {
      title: '是否需要发货',
      index: 'need_to_ship',
      render: 'need_to_ship',
      iif: item => item.type === 4,
    },
    {
      title: '是否需要收货',
      index: 'need_to_ship',
      render: 'need_to_ship',
      iif: item => item.type === 2,
    },
    {
      title: '是否需换货',
      index: 'need_to_exchange',
      render: 'need_to_exchange',
      iif: item => item.type === 2,
    },
    { title: 'JSL', index: 'is_jsl', render: 'is_jsl' },
    { title: '运输方式', index: 'trans_method_name' },
    { title: '运费', index: 'freight' },
    { title: '发货物流', index: 'express_company.name' },
    { title: '默认物流', index: 'default_logistics', render: 'default_logistics' },
    // { title: '查货电话', index: 'query_phone' },
    // { title: '承运公司', index: 'trans_company' },
    { title: '三方物流公司', index: 'wld.wld_company' },
    { title: '物流单号', index: 'wld.wld_code', render: 'wld_code' },
    // { title: '到货日期', index: 'receive_date' },
    { title: '审批状态', index: 'flow_status_name' },
    { title: 'JS标准', index: 'js_price_type_name' },
    { title: '创建日期', index: 'created_at' },
    { title: '更新日期', index: 'updated_at' },
    {
      title: '借支单ID',
      index: 'record_id',
      render: 'record_id',
      iif: item => item.record_id > 0,
    },
    { title: '备注', index: 'memo', render: 'memo' },
    {
      title: '电商订单',
      index: 'ysbangs',
      render: 'ysbangs',
      iif: item => item.ysbangs.length > 0,
    },
  ];

  /** 基础信息其他 */
  basicOther: SVColumn[] = [
    { title: '总金额(元)', index: 'total' },
    { title: '立即折扣金额', index: 'immediate_discount' },
    { title: '折扣明细金额', index: 'discount_total' },
    { title: '总折扣金额(元)', index: 'total_discount' },
    { title: '折后金额(元)', index: 'real_total' },
  ];

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];

  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];

  private destroy$ = new Subject<void>();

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
        .flowCheckData({ flow_id: 4, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
  }

  ngOnInit(): void {
    if (this.record && this.record.id > 0) {
      this.initHttpRequest(0, () => {
        this.fetchFlowData();
      });
      this.getQuota();
      this.STConfig.bordered = true;
    }

    this.dataSend.listen.pipe(takeUntil(this.destroy$)).subscribe(event => {
      if (event.event === 'fhdSyncBatch') {
        // 发货单同步小号事件
        this.refresh();
      }
    });
  }

  ngOnDestroy(): void {
    if (this.detailInstance) {
      this.detailInstance.destroy();
    }
    if (this.invoiceInstance) {
      this.invoiceInstance.destroy();
    }

    if (this.discountDtlInstance) {
      this.discountDtlInstance.destroy();
    }

    if (this.repaymentDtlInstance) {
      this.repaymentDtlInstance.destroy();
    }

    this.destroy$.next();
    this.destroy$.complete();
  }

  //获取台账额度
  getQuota(): void {
    this._salereqService.getQuota(this.record.id).subscribe(res => {
      if (res.code === 0) {
        res.data.able_balance = Number(res.data.able_balance);
        this.quotaData = res.data;
      }
    });
  }

  /** 标签切换 */
  tabsChange(value): void {
    this.currentTabIndex = value;
    switch (value) {
      case 1:
        break;
      case 2:
      default:
        break;
    }
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService
      .startFlow({ flow_id: 4, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
          this.dataSend.notify('salereqRes');
        }
      });
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat' | 'careOf'} str 可选
   */
  flowCheck(type): void {
    if (type == 'careOf') {
      this.isCareOf = true;
    }
    this.refresh();
    this.dataSend.notify('salereqRes');
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
    this.dataSend.notify('salereqRes');
  }

  viewDataSwitch(fields) {
    const data = fields.data,
      keys = Object.keys(data);
    keys.forEach(key => {
      if (typeof data[key] === 'boolean') {
        data[key] = transformBoolean(data[key]);
      }
    });
    return fields;
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(MarketingSalereqEditComponent, { record: this.i }, { size: 'md' })
      .subscribe(boolean => {
        if (boolean) {
          this.dataSend.notify('salereqRes');
          // 通知电商订单列表更新
          this.dataSend.notify('eCommerceOrderRes');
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
          opid: '70002',
          fileLists: f /*, fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => this.refresh());
  }

  /**
   * 删除ERP发货单后退单
   */
  returnSaleRequest(e): void {
    e.stopPropagation();
    this.fullSpinService.createOpen();
    this._salereqService
      .returnSaleRequest(this.deepGet(this.i, 'id'))
      .subscribe(
        res => {
          if (res.code === 0) {
            this.refresh();
          }
        },
        () => {
          this.fullSpinService.close();
        },
        () => {
          this.fullSpinService.close();
        },
      );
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
  printer(): void {
    this.modal
      .createStatic(
        PrintComponent,
        { record: this.i, printParams: { type: 1, model_id: this.i.id } },
        {
          size: 'md',
          modalOptions: {
            nzTitle: `打印-销售申请单: #${deepGet(this.i, 'id')}-${deepGet(
              this.i,
              'customer.name',
            )}`,
          },
        },
      )
      .subscribe();
  }

  /** 打印购销合同 */
  printerContract(): void {
    //先弹窗配置
    this.modal
      .createStatic(
        DeployComponent,
        {
          i: {
            id: 0,
          },
          record: this.i,
        },
        { size: 'md' },
      )
      .subscribe(bool => {
        this.modal
          .createStatic(
            PrintContractComponent,
            {
              record: this.i,
              printParams: { type: 1, model_id: this.i.id },
              setParams: bool,
            },
            {
              size: 'md',
              modalOptions: {
                nzTitle: `打印-购销合同: #${deepGet(this.i, 'id')}-${deepGet(
                  this.i,
                  'customer.name',
                )}`,
              },
            },
          )
          .subscribe();
      });
  }

  /** 同步发货单 */
  syncFhd(): void {
    this.fullSpinService.createOpen();
    this._salereqService.syncFhd(deepGet(this.i, 'id')).subscribe(
      res => {
        if (res.code === 0) {
          this.refresh();
        }
      },
      () => {
        this.fullSpinService.close();
      },
      () => {
        this.fullSpinService.close();
      },
    );
  }

  /**
   * 细单数据编辑更新
   * @param {string} params 当前修改值
   * @param {any} id 行数据
   * @param {any} instance 当编辑组件实例
   */
  detailEditUpdate(id: number, params: any, instance: any): void {
    this._salereqService.editDtl(id, params).subscribe(res => {
      if (res.code === 0) {
        this.initHttpRequest();
      }
    });
  }

  /**
   * 编辑单价
   * @param {string} value 当前修改值
   * @param {any} item 行数据
   * @param {any} instance 当编辑组件实例
   */
  // unitEidt(value: string, item: any, instance: any): void {
  //   const params: salereqDtlForm = {sale_request_id: this.record.id, price_id: item.price.id, unit_price: value, quantity: item.quantity, memo: item.meno };
  //   this.detailEditUpdate(item.id, params, instance);
  // }

  /**
   * 编辑数量
   * @param {number} value 当前修改值
   * @param {any} item 行数据
   * @param {any} instance 当编辑组件实例
   */
  quantityEidt(value: number, item: any, instance: any): void {
    const params: SalereqDtlForm = {
      sale_request_id: this.record.id,
      price_id: item.price.id,
      unit_price: item.unit_price,
      quantity: value,
      sale_record_dtl_id: this.deepGet(item, 'sale_record_dtl.id'),
      agreement_id: this.deepGet(item, 'agreement_dtl.agreement_id'),
      memo: item.meno,
      js_type: item.js_type,
      task_goods_id: item.task_goods_id,
    };
    this.detailEditUpdate(item.id, params, instance);
  }

  /** 同步ERP批号小号 */
  syncNum(): void { }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(`/sale_request/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `销售申请单(${res.data.prev})`;
            }
          });
          this.i = null;
          this.record.id = res.data.prev;
          this.refresh();
        }
      });
  }

  /** 下一条 */
  next(): void {
    this._commonService
      .onPage(`/sale_request/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `销售申请单(${res.data.next})`;
            }
          });
          this.i = null;
          this.record.id = res.data.next;
          this.refresh();
        }
      });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.flowData = null;
    this.initHttpRequest(0, () => {
      this.fetchFlowData();
    });
    this.getQuota();
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(id?: number, callback?: Function): Promise<any> {
    this.updatedUrlParams(`/marketing/salereq/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `销售申请(${this.record.id})`;
    }

    // 查看
    this.i = await this._salereqService
      .view(this.record.id, this.viewDataSwitch)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          if (this.detailContainer && this.detailContainer.get(0) == null) {
            this.detailInstance = this.detailContainer.createComponent(
              this.factoryResolver.resolveComponentFactory(
                MarketingSalereqDetailListComponent,
              ),
            );
            this.detailInstance.instance.record = res.data;
            this.detailInstance.instance.listQueryParams = this.detailInstance.instance.STConfig.req.params = {
              sale_request_id: this.record.id,
            };
            this.detailInstance.instance.onUpdateChange.subscribe(() => {
              this.discountDtlInstance.instance.st.reload();
              this.getQuota();
              this.initHttpRequest();
              this.dataSend.notify('salereqRes');
            });
          }
          if (this.invoiceContainer && this.invoiceContainer.get(0) == null) {
            this.invoiceInstance = this.invoiceContainer.createComponent(
              this.factoryResolver.resolveComponentFactory(
                MarketingInvoiceListComponent,
              ),
            );
            this.invoiceInstance.instance.sale_request_id = res.data.id;
            this.invoiceInstance.instance.sale_request_type = res.data.type;
            this.invoiceInstance.instance.listQueryParams = this.invoiceInstance.instance.STConfig.req.params = {
              sale_request_id: this.record.id,
            };
            // inputSearch
            this.invoiceInstance.instance.isHideTopTool = false;
            this.invoiceInstance.instance.STConfig.req.lazyLoad = true;

            setTimeout(() => {
              this.invoiceInstance.instance.st.clearStatus();
              this.invoiceInstance.instance.st.reload();
            }, 200);

            this.invoiceInstance.instance.st.change.subscribe(
              (change: STChange) => {
                if (change.type === 'loaded') {
                  this.initHttpRequest();
                }
              },
            );
          }
          if (
            this.discountDtlContainer &&
            this.discountDtlContainer.get(0) == null
          ) {
            this.discountDtlInstance = this.discountDtlContainer.createComponent(
              this.factoryResolver.resolveComponentFactory(
                MarketingSalereqDiscountDetailComponent,
              ),
            );
            this.discountDtlInstance.instance.listQueryParams = this.discountDtlInstance.instance.STConfig.req.params = {
              sale_request_id: this.record.id,
            };
            this.discountDtlInstance.instance.record = res.data;
            this.discountDtlInstance.instance.st.change.subscribe(
              (change: STChange) => {
                if (change.type === 'loaded') {
                  this.initHttpRequest();
                }
              },
            );
            this.discountDtlInstance.instance.onUpdateChange.subscribe(() => {
              setTimeout(() => {
                this.discountDtlInstance.instance.record = res.data;
              }, 200);
              this.detailInstance.instance.st.reload();
              this.getQuota();
              this.initHttpRequest();
            });
          }
          if (
            this.repaymentDtlContainer &&
            this.repaymentDtlContainer.get(0) == null
          ) {
            this.repaymentDtlInstance = this.repaymentDtlContainer.createComponent(
              this.factoryResolver.resolveComponentFactory(
                MarketingSalereqRepaymentListComponent,
              ),
            );
            this.repaymentDtlInstance.instance.record = res.data;
            this.repaymentDtlInstance.instance.listQueryParams = {
              sale_request_id: res.data.id,
            };
          }
        }, 1);
        if (
          this.discountDtlContainer &&
          this.discountDtlContainer.get(0)
        ) {
          this.discountDtlInstance.instance.record = res.data;
        }
        //销售申请显示关联协议
        if (isObject(res.data)) res.data.agreements = res.data.agreements || [];
        return res.data;
      })
      .catch(error => console.error(error));

    if (typeof callback === 'function') {
      callback();
    }

    this.handleCareOfExchangeResult();
  }
  /**
   * 操作成功后模态框信息交互
   * @param {number} id 销售单ID
   * @param {string} title 模态框标题
   * @param {string} address 收货地址
   */
  actionModalMsg(id: number, title: string, address: string): void {
    if (!id) return;
    this._modalService.confirm({
      nzTitle: `<i>${title}</i>`,
      nzContent: `<b>是否打开-#${id}?</b><div><b class="red">收货地址：${address ? address : ''}</b></div>`,
      nzBodyStyle: { padding: '32px 32px 24px' },
      nzOnCancel: () => { },
      nzOnOk: () => {
        this.router.navigate(['/marketing/salereq', id]);
      },
      nzOkText: '打开',
      nzCancelText: '关闭',
    });
  }
  /**
   * 货款删除权限
   * @returns {boolean}
   */
  get fhdDeleteAuth(): boolean {
    return (
      this.selectedRows.length > 0 &&
      this.detailInstance.instance.st._data.every(v =>
        deepGet(v, '_auth.delete'),
      )
    );
  }

  /** 更新物流信息 */
  async updateLogistics(id): Promise<any> {
    this.isLoadingWld = true;
    this.i.logisticsData = [];
    let params = {
      sale_request_id: id,
    };
    this._salereqService.getWldTrack(params).subscribe(res => {
      if (res.code === 0) {
        this.i.wld = res.data;
        if (this.i.wld.wld_code) {
          this._message.success('更新成功');
        } else {
          this._message.info('暂无物流信息');
        }
        this.isLoadingWld = false;
      }
    });
  }

  /**
   * 借支台账
   * @param {id} number
   */
  goToqQuota(id): void {
    this.router.navigateByUrl(`/obtain/book?id=${id}`);
  }
  private resetCareOfWatcher(): void {
    this.clearCareOfTimer();
    this.careOfCheckAttempts = 0;
  }

  private handleCareOfExchangeResult(): void {
    if (!this.isCareOf) {
      this.resetCareOfWatcher();
      return;
    }
    if (this.i && this.i.exchange_sale_request) {
      this.actionModalMsg(
        this.i.exchange_sale_request.id,
        'K换单自动生成成功',
        this.i.exchange_sale_request.sendto_address
      );
      this.isCareOf = false;
      this.resetCareOfWatcher();
      return;
    }
    this.scheduleCareOfRecheck();
  }

  private scheduleCareOfRecheck(): void {
    if (this.careOfCheckAttempts >= this.maxCareOfCheckAttempts) {
      this.resetCareOfWatcher();
      this.isCareOf = false;
      return;
    }
    this.clearCareOfTimer();
    this.careOfCheckTimer = setTimeout(() => {
      this.careOfCheckAttempts++;
      this._salereqService
        .view(this.record.id, this.viewDataSwitch)
        .toPromise()
        .then(res => {
          this.i = res.data;
          this.handleCareOfExchangeResult();
        })
        .catch(() => {
          this.scheduleCareOfRecheck();
        });
    }, this.careOfCheckDelay);
  }

  private clearCareOfTimer(): void {
    if (this.careOfCheckTimer) {
      clearTimeout(this.careOfCheckTimer);
      this.careOfCheckTimer = null;
    }
  }

  /**
   * 修改本单可使用金额
   */
  editDtlChange(amount: any, id: number): void {
    this._salereqService.editHkhx(id, amount).subscribe(res => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 查看历史发货数据及货款情况
   */
  checkHxData() {
    this.modal
      .createStatic(
        MarketingSalereqHxDataComponent,
        { record: this.i },
        { size: 1200, includeTabs: true },
      )
      .subscribe();
  }
  /**
   * 查看电商订单
   */
  checkOrder() {
    this.modal
      .createStatic(
        MarketingSalereqYsbOrderComponent,
        { record: this.i },
        { size: 1000, includeTabs: true },
      )
      .subscribe();
  }
}
