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
import { ViewBasis } from '../../../view-basis';
import { TransferYxfkPrint } from '../../../../shared/prints-tpl/transfer-yxfk/transfer-yxfk.print';
import { deepGet } from '@delon/util';
import { TransfersService } from '../../../../service/transfers.service';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { CommonService } from '../../../../service/common.service';
import { TransfersMoneySalePaymentEditComponent } from '../edit/edit.component';
import { TransfersMoneySalePaymentDetailListComponent } from '../detail-list/detail-list.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { NzModalService } from 'ng-zorro-antd/modal';
import { FleeingGoodsDisposeUntreatedFleeingGoodsListComponent } from '../../../fleeing-goods/dispose/untreated-fleeing-goods/list.component';
@Component({
  selector: 'app-sale-payment-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.less'],
})
export class TransfersSalePaymentViewComponent extends ViewBasis
  implements OnInit, OnDestroy {
  record: any = {};
  params: any = {};
  i: any;
  /** 审批流数据 */
  flowData: Flows;
  /** 当前标签页下标 */
  currentTabIndex: number = 0;
  /** 销售细单实例 */
  detailInstance: ComponentRef<TransfersMoneySalePaymentDetailListComponent>;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;

  // 销售细单
  @ViewChild('detailContainer', { read: ViewContainerRef, static: false })
  detailContainer: ViewContainerRef;

  constructor(
    private _injector: Injector,
    private _transfersService: TransfersService,
    private _flowService: FlowService,
    private _commonService: CommonService,
    private _modal: NzModalService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }
  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '申请日期', index: 'created_at' },
    { title: '到款方式', index: 'dk_type_name' },
    { title: '款项类型', index: 'kx_type_name' },
    { title: '业务员', index: 'operator.name', render: 'operator' },
    { title: '单位名称', index: 'company.name', render: 'company' },
    { title: '经办人', index: 'manager.name', render: 'manager' },
    { title: '金额', index: 'amount', render: 'amount' },
    { title: '付款原因', index: 'memo', render: 'memo' },
  ];

  /** 付款单位 */
  paymentCompany: SVColumn[] = [
    { title: '开户名', index: 'bank_account' },
    { title: '开户行', index: 'bank_deposit' },
    { title: '银行账号', index: 'bank_no' },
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
        .flowCheckData({ flow_id: 10, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
  }

  ngOnInit(): void {
    if (this.record && this.record.id > 0) {
      this.initHttpRequest('', () => {
        this.fetchFlowData();
      });
      this.STConfig.bordered = true;
    }
  }

  ngOnDestroy(): void {
    if (this.detailInstance) {
      this.detailInstance.destroy();
    }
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
      .startFlow({ flow_id: 10, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
          this.dataSend.notify('yfk');
        }
      });
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat'} str 可选
   */
  flowCheck(): void {
    this.refresh();
    this.dataSend.notify('yfk');
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
    this.dataSend.notify('yfk');
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(
        TransfersMoneySalePaymentEditComponent,
        { record: this.i },
        { size: 'md' },
      )
      .subscribe(boolean => {
        if (boolean) {
          this.refresh();
          this.dataSend.notify('yfk');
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
          opid: '50003',
          fileLists: f /*fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => {
        this.refresh();
        this.dataSend.notify('yfk');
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
  printer(): void {
    if (this.i._flow.record_id) {
      if (this.i._flow.business_callback_at) {
        this.modal
          .createStatic(
            TransferYxfkPrint,
            {
              extraData: this.i,
              printParams: { type: 10, model_id: this.i.id },
            },
            {
              size: 'md',
              modalOptions: {
                nzTitle: `打印-营销付款申请单: #${deepGet(this.i, 'id')}`,
              },
            },
          )
          .subscribe();
      } else {
        this.i = this.flowData = null;
        this.initHttpRequest('printer');
      }
    } else {
      this.modal
        .createStatic(
          TransferYxfkPrint,
          { extraData: this.i, printParams: { type: 10, model_id: this.i.id } },
          {
            size: 'md',
            modalOptions: {
              nzTitle: `打印-营销付款申请单: #${deepGet(this.i, 'id')}`,
            },
          },
        )
        .subscribe();
    }
  }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(`/transfer/yfk/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `营销付款单(${res.data.prev})`;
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
      .onPage(`/transfer/yfk/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `营销付款单(${res.data.next})`;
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
    this.initHttpRequest('', () => {
      this.fetchFlowData();
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(value: any, callback?: Function): Promise<any> {
    let isPrinter = value;
    this.updatedUrlParams(`/transfers/sale-payment/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `营销付款单(${this.record.id})`;
    }

    // 查看
    this.i = await this._transfersService
      .yfkView(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          if (this.detailContainer && this.detailContainer.get(0) == null) {
            this.detailInstance = this.detailContainer.createComponent(
              this.factoryResolver.resolveComponentFactory(
                TransfersMoneySalePaymentDetailListComponent,
              ),
            );
            this.detailInstance.instance.record = res.data;
            this.detailInstance.instance.listQueryParams = this.detailInstance.instance.STConfig.req.params = {
              main_id: this.record.id,
            };
            this.detailInstance.instance.onUpdateChange.subscribe(() => {
              this.initHttpRequest('');
              this.dataSend.notify('yfk');
            });
          }
        }, 1);
        return res.data;
      })
      .catch(error => console.error(error));

    if (typeof callback === 'function') {
      callback();
    }

    if (isPrinter == 'printer') {
      if (this.i._flow.business_callback_at) {
        this.modal
          .createStatic(
            TransferYxfkPrint,
            {
              extraData: this.i,
              printParams: { type: 10, model_id: this.i.id },
            },
            {
              size: 'md',
              modalOptions: {
                nzTitle: `打印-营销付款申请单: #${deepGet(this.i, 'id')}`,
              },
            },
          )
          .subscribe();
      } else {
        this._modal.info({
          nzTitle: '未获取到审批人，请5秒后再打印。',
          nzContent: '',
        });
      }
    }
  }

  /**查看未核销金额 */
  checkWhxAmount(item: any): void {
    if (item.whx_amount > 0) {
      // 体现同部门、业务员、配送公司的未核销数据明细
      this.router.navigateByUrl(
        `/report/fhdhx-detail?sys_company_id=${item.sys_company_id}&dept_id=${item.dept_id}&operator_id=${item.operator_id}&delivery_company_id=${item.delivery_company_id}&hxw=0`,
      );
    }

  }

  /** 窜货处理 */
  untreatedFleeingGoods(item: any, type: string): void {
    this.modal
      .createStatic(FleeingGoodsDisposeUntreatedFleeingGoodsListComponent, { record: item, type: type }, { size: 1000 })
      .subscribe(() => {
      });
  }
}
