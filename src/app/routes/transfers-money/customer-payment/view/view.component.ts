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
import { TransferHkdkPrint } from '../../../../shared/prints-tpl/transfer-khdk/transfer-hkdk.print';
import { deepGet } from '@delon/util';
import { merge } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { CommonService } from '../../../../service/common.service';
import { TransfersMoneyCustomerPaymentEditComponent } from '../edit/edit.component';
import { TransfersMoneyCustomerPaymentDetailListComponent } from '../detail-list/detail-list.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';

@Component({
  selector: 'app-margin-turn-goods-money-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.less'],
})
export class TransfersCustomerPaymentViewComponent extends ViewBasis
  implements OnInit, OnDestroy {
  record: any = {};
  params: any = {};
  i: any;
  /** 审批流数据 */
  flowData: Flows;
  /** 当前标签页下标 */
  currentTabIndex: number = 0;
  /** 销售细单实例 */
  detailInstance: ComponentRef<
    TransfersMoneyCustomerPaymentDetailListComponent
  >;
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
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe(params => {
      this.record.id = params.id;
    });
  }

  /** 基础信息 */
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '汇款日期', index: 'hk_date' },
    { title: '到款方式', index: 'dk_type_name' },
    { title: '款项类型', index: 'kx_type_name' },
    { title: '业务经办人', index: 'operator.name', render: 'operator' },
    { title: '代理区域', index: 'region' },
    { title: '单位名称', index: 'company.name', render: 'company' },
    { title: '汇款人(单位)', index: 'hk_user' },
    { title: '汇入行', index: 'bank' },
    { title: '金额', index: 'amount', render: 'amount' },
    { title: '推广保证金', index: 'amount_tg', render: 'amount_tg' },
    { title: '区域经理', index: 'manager?.name', render: 'manager' },
    { title: '备注', index: 'memo', render: 'memo' },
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
        .flowCheckData({ flow_id: 8, model_id: this.record.id })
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
      .startFlow({ flow_id: 8, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
          this.dataSend.notify('kdk');
        }
      });
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat'} str 可选
   */
  flowCheck(): void {
    this.refresh();
    this.dataSend.notify('kdk');
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
    this.dataSend.notify('kdk');
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(
        TransfersMoneyCustomerPaymentEditComponent,
        { record: this.i },
        { size: 'md' },
      )
      .subscribe(boolean => {
        if (boolean) {
          this.refresh();
          this.dataSend.notify('kdk');
        }
      });
  }

  /**
   * 编辑推广保证金额
   * @param {object} value
   * @param {any} item 编辑行数据
   * @param {any} instance 实例
   */
  editChange(value, item, instance): void {
    this._transfersService
      .kdkEdit(item.id, merge(item, { amount_tg: value }))
      .subscribe(res => {
        if (res.code === 0) {
          instance.loading = false;
        } else {
          instance.recoverValue();
        }
        this.refresh();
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
          opid: '50001',
          fileLists: f /*, fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => {
        this.refresh();
        this.dataSend.notify('kdk');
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
  printer(record): void {
    this.modal
      .createStatic(
        TransferHkdkPrint,
        {
          extraData: {
            id: record.id,
            creator: record.manager,
            updater: record._flow,
            created_at: record.created_at,
            isBottomData: 'updater',
            sys_company_id: record.sys_company_id,
            dk_type_name: record.dk_type_name,
          },
          dtlData: {
            cpersonname: record.operator ? record.operator.name : '',
            ccusname: record.company ? record.company.name : '',
            region: record.region,
            hk_date: record.hk_date,
            bank: record.bank,
            amount: record.amount,
            hk_user: record.hk_user,
            cdepname: record.dept ? record.dept.name : '',
            memo: record.memo,
          },
          printParams: { type: 8, model_id: this.i.id },
        },
        {
          size: 'md',
          modalOptions: {
            nzTitle: `打印-客户到款通知单: #${deepGet(this.i, 'id')}`,
          },
        },
      )
      .subscribe();
  }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(`/transfer/kdk/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `客户到款通知单(${res.data.prev})`;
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
      .onPage(`/transfer/kdk/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `客户到款通知单(${res.data.next})`;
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
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(id?: number, callback?: Function): Promise<any> {
    this.updatedUrlParams(`/transfers/customer-payment/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `客户到款通知单(${this.record.id})`;
    }

    // 查看
    this.i = await this._transfersService
      .kdkView(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          if (this.detailContainer && this.detailContainer.get(0) == null) {
            this.detailInstance = this.detailContainer.createComponent(
              this.factoryResolver.resolveComponentFactory(
                TransfersMoneyCustomerPaymentDetailListComponent,
              ),
            );
            this.detailInstance.instance.record = res.data;
            this.detailInstance.instance.listQueryParams = this.detailInstance.instance.STConfig.req.params = {
              main_id: this.record.id,
            };
            this.detailInstance.instance.onUpdateChange.subscribe(() => {
              this.initHttpRequest();
              this.dataSend.notify('kdk');
            });
          }
        }, 1);
        if (this.deepGet(res.data, 'kx_type') == 1) {
          this.basicColumns.filter(
            v => v.index === 'amount_tg',
          )[0].hidden = true;
        } else {
          this.basicColumns.filter(
            v => v.index === 'amount_tg',
          )[0].hidden = false;
        }
        return res.data;
      })
      .catch(error => console.error(error));

    if (typeof callback === 'function') {
      callback();
    }
  }
}
