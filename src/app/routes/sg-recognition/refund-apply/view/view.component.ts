import { Component, OnInit, Injector } from '@angular/core';
import { ModalHelper } from '@delon/theme';
import { RecognitionCheckParams } from '../../../../interface/from.interface';
import { ResponseListData } from '../../../../interface/basis.interface';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { STColumn } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { getNestAttribute } from '../../../../utils/utils-function';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';
import { SgRecognitionRefundApplyEditDtlComponent } from '../edit-dtl/edit-dtl.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { TransferBzjtkPrint } from '../../../../shared/prints-tpl/transfer-bzjtk/transfer-bzjtk.print';
import { TransferBzjtkSzPrint } from '../../../../shared/prints-tpl/transfer-bzjtk-sz/transfer-bzjtk-sz.print';
import { SgRecognitionRefundApplyEditComponent } from '../edit/edit.component';
import { uploadFile } from '../../../../models/upload/upload-file.model';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { FleeingGoodsDisposeUntreatedFleeingGoodsListComponent } from '../../../fleeing-goods/dispose/untreated-fleeing-goods/list.component';
import { deepGet } from '@delon/util';

@Component({
  selector: 'app-sg-recognition-refund-apply-view',
  templateUrl: './view.component.html',
  styleUrls: ['../affirm-fund.view.less'],
})
export class SgRecognitionRefundApplyViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  nest: Function = getNestAttribute;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 细单数据 */
  honorcheckDtl: any;
  /** 审批流数据 */
  flowData: Flows;
  basicColumns: SVColumn[] = [
    { title: '所属公司', index: 'sys_company.name' },
    { title: '申请日期', index: 'apply_at' },
    { title: '创建人', index: 'creator.name', render: 'creator_name' },
    { title: '款项类型', index: 'skxtype_name' },
    { title: '收款类型', index: 'type_name' },
    { title: '打款人', index: 'payer', render: 'payer' },
    { title: '单位名称', index: 'company', render: 'company' },
    { title: '业务员', index: 'operator', render: 'operator' },
    { title: '区域经理', index: 'manager', render: 'manager' },
    { title: '部门名称', index: 'dept', render: 'dept' },
    { title: '代理区域', index: 'region' },
    { title: '操作品种', index: 'goods', render: 'goods' },
    { title: '品种规格', index: 'goods_type', render: 'goods_type' },
    { title: '付款原因', index: 'memo' },
  ];
  basicOther: SVColumn[] = [
    { title: '金额', index: 'amount', render: 'amount' },
    { title: '付款单位开户名', index: 'bank_account' },
    { title: '付款单位开户行', index: 'bank_deposit' },
    { title: '付款单位银行账号', index: 'bank_no' },
  ]
  /** 申请单细单 */
  honorcheckColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: '来源单号', index: 'source.source_id', render: 'source_id' },
    { title: '款项类型', index: 'source.skxtype_name' },
    { title: '打款人', render: 'payer' },
    { title: '单位名称', render: 'delivery_company_name' },
    { title: '业务员', render: 'operator_name' },
    { title: '区域经理', render: 'manager_name' },
    { title: '部门', render: 'dept_name' },
    { title: '行标记', index: 'source.hbj' },
    { title: '金额', index: 'amount', render: 'amount' },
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
  constructor(
    public _sgRecognitionService: SgRecognitionService,
    private _injector: Injector,
    private _modal: ModalHelper,
    private _nzModalService: NzModalService,
    private _flowService: FlowService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    this.initHttpRequest();
  }

  /** 新增申请单细单 */
  add(): void {
    this._modal.createStatic(SgRecognitionRefundApplyEditDtlComponent, {
      i: { id: 0 },
      record: this.i
    }, { size: 1200 }).subscribe(() => this.refresh());
  }

  /**
   * @param {number} id
   */
  getDtl(id: number): Promise<ResponseListData> {
    return this._sgRecognitionService.getTkSgDtlList({ main_id: id }).toPromise();
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.honorcheckDtl = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    console.log('prev');
  }

  /** 下一条 */
  next(): void {
    console.log('next');
  }

  /** 删除 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService.removeTkDtl(ids).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /**
   * 查看协议附件
   * @param {any[]} files 附件列表
   */
  viewAttach(files: any[], i, file: any,): void {
    this.initImagesIndex = i;
    this.imagesList = files
      .map(m => {
        return this.isImg(m.file_name)
          ? { title: m.file_name, src: m.show_path }
          : null;
      })
      .filter(v => !!v);
    if (files.length != this.imagesList.length) {
      const matchedFile = this.imagesList.findIndex(img => img.title === file.file_name);
      this.initImagesIndex = matchedFile !== -1 ? matchedFile : 0; // 如果没有找到，默认赋值为0
    }
  }

  /** 当退出浏览附件时 */
  viewerHide(): void {
    this.imagesList = [];
  }
  printer(record) {
    record.isSg = true;
    record.manager = record.creator
    this.modal.createStatic(record.type == 2 ? TransferBzjtkSzPrint : TransferBzjtkPrint, {
      extraData: record,
      printParams: { type: 19, model_id: record.id }
    }, {
      size: 'md',
      modalOptions: { nzTitle: `打印SG退款申请单:#${this.deepGet(record, 'id')}` }
    }).subscribe();
  }
  basicEdit(i) {
    this.modal.create(SgRecognitionRefundApplyEditComponent, { record: i }, { size: 'md' }).subscribe(() => this.refresh());
  }
  basicUpload(record) {
    this._injector.get(uploadFile).uploadFile(record.id, 110002, record.attach_files,
      () => this.reload()).subscribe(() => this.refresh());
  }

  //修改金额
  editDtlChange(value, item, instance): void {
    let data = value.toFixed(2)
    this._sgRecognitionService
      .editTkDtl(item.id, { amount: data })
      .subscribe(res => {
        if (res.code === 0) {
          instance.loading = false;
          this.refresh();
        } else {
          instance.recoverValue();
        }
      });
  }
  /** 页面初始化数据请求 */
  async initHttpRequest() {
    if (window.location.hash.indexOf(this.record.id) !== -1) {
      this.rts.title = `SG退款申请-查看(${this.record.id})`;
    }
    // 查看
    this.i = await this._sgRecognitionService.getTkApply(this.record.id)
      .toPromise()
      .then(res => {
        return res.data;
      }).catch(error => console.error(error));

    // 记录详单
    this.honorcheckDtl = await this.getDtl(this.record.id).then(res => res.data)
      .catch(error => console.error(error));


    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (
      deepGet(this.i, '_flow.status') != 0 &&
      deepGet(this.i, '_flow.record_id') != null
    ) {
      await this._flowService
        .flowCheckData({ flow_id: 21, model_id: this.record.id })
        .subscribe(res => {
          if (res.code === 0) {
            this.flowData = Object.assign(res.data, { billData: this.i });
          }
        });
    }
  }
  /**
* 发起流程
*/
  startFlow(): void {
    this._flowService
      .startFlow({ flow_id: 21, model_id: this.record.id })
      .subscribe(res => {
        if (res.code === 0) {
          this.refresh();
        }
      });
  }

  /**
   * 审批成功回调
   * @param {'check' | 'retreat' | 'careOf'} str 可选
   */
  flowCheck(type): void {
    this.refresh();
  }

  /**
   * 撤回流程
   * @param {MouseEvent} event
   */
  onRetract(event: MouseEvent): void {
    this.refresh();
  }

  /** 窜货处理 */
  untreatedFleeingGoods(item: any, type: string): void {
    this.modal
      .createStatic(FleeingGoodsDisposeUntreatedFleeingGoodsListComponent, { record: item, type: type }, { size: 1000 })
      .subscribe(() => {
      });
  }
}
