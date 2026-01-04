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
import { TransferYxzkPrint } from '../../../../shared/prints-tpl/transfer-yxzk/transfer-yxzk.print';
import { deepGet } from '@delon/util';
import { merge } from 'lodash';
import { TransfersService } from '../../../../service/transfers.service';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { CommonService } from '../../../../service/common.service';
import { TransfersMoneyTransferPaymentEditComponent } from '../edit/edit.component';
import { TransfersMoneyTransferPaymentDetailListComponent } from '../detail-list/detail-list.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';

@Component({
  selector: 'app-margin-turn-goods-money-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.less'],
})
export class TransfersPaymentViewComponent extends ViewBasis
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
    TransfersMoneyTransferPaymentDetailListComponent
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
    { title: '转款日期', index: 'created_at' },
    { title: '到款方式', index: 'dk_type_name' },
    { title: '款项类型', index: 'kx_type_name' },
    {
      title: '转出业务员',
      index: 'operator_from.name',
      render: 'operator_from',
    },
    { title: '转出单位', index: 'company_from.name', render: 'company_from' },
    {
      title: '转出区域经理',
      index: 'manager_from.name',
      render: 'manager_from',
    },
    { title: '转入业务员', index: 'operator_to.name', render: 'operator_to' },
    { title: '转入单位', index: 'company_to.name', render: 'company_to' },
    { title: '转入区域经理', index: 'manager_to.name', render: 'manager_to' },
    { title: '金额', index: 'amount', render: 'amount' },
    { title: '推广保证金', index: 'amount_tg', render: 'amount_tg' },
    { title: '转款原因', index: 'memo' },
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
        .flowCheckData({ flow_id: 9, model_id: this.record.id })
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
      .startFlow({ flow_id: 9, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
          this.dataSend.notify('yzk');
        }
      });
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat'} str 可选
   */
  flowCheck(): void {
    this.refresh();
    this.dataSend.notify('yzk');
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
    this.dataSend.notify('yzk');
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal
      .create(
        TransfersMoneyTransferPaymentEditComponent,
        { record: this.i },
        { size: 'md' },
      )
      .subscribe(boolean => {
        if (boolean) {
          this.refresh();
          this.dataSend.notify('yzk');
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
      .yzkEdit(item.id, merge(item, { amount_tg: value }))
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
          opid: '50002',
          fileLists: f /*fileType: 'image/png,image/jpeg,image/bmp'*/,
          removeCallback: () => this.refresh(),
        },
        { size: 'md' },
      )
      .subscribe(() => {
        this.refresh();
        this.dataSend.notify('yzk');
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
    this.modal
      .createStatic(
        TransferYxzkPrint,
        { extraData: this.i, printParams: { type: 9, model_id: this.i.id } },
        {
          size: 'md',
          modalOptions: {
            nzTitle: `打印-营销转款申请单: #${deepGet(this.i, 'id')}`,
          },
        },
      )
      .subscribe();
  }

  /** 上一条 */
  prev(): void {
    this._commonService
      .onPage(`/transfer/yzk/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.prev) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `营销转款申请单(${res.data.prev})`;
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
      .onPage(`/transfer/yzk/get_pn/${this.record.id}`, this.routeQureyParams)
      .subscribe(res => {
        if (res.data.next) {
          this.rts.items.forEach(item => {
            if (item.title.text.includes(this.record.id) && this.rts.curUrl === item.url) {
              item.title.text = `营销转款申请单(${res.data.next})`;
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
    this.updatedUrlParams(`/transfers/transfer-payment/${this.record.id}`);
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `营销转款申请单(${this.record.id})`;
    }

    // 查看
    this.i = await this._transfersService
      .yzkView(this.record.id)
      .toPromise()
      .then(res => {
        setTimeout(() => {
          if (this.detailContainer && this.detailContainer.get(0) == null) {
            this.detailInstance = this.detailContainer.createComponent(
              this.factoryResolver.resolveComponentFactory(
                TransfersMoneyTransferPaymentDetailListComponent,
              ),
            );
            this.detailInstance.instance.record = res.data;
            this.detailInstance.instance.listQueryParams = this.detailInstance.instance.STConfig.req.params = {
              main_id: this.record.id,
            };
            this.detailInstance.instance.onUpdateChange.subscribe(() => {
              this.initHttpRequest();
              this.dataSend.notify('yzk');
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
