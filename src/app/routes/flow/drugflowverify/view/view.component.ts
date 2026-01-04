import { Component, OnInit, Injector } from '@angular/core';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { deepGet } from '@delon/util';
import { ViewBasis } from '../../../view-basis';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { CommonService } from '../../../../service/common.service';
import { FlowService } from '../../../../service/flow.service';
import { Flows } from '../../../../interface/component/approve-flow.interface';
import { FlowDrugflowverifyEditComponent } from '../edit/edit.component';
import { transformUploadFile } from '../../../../utils/utils-function';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';

@Component({
  selector: 'app-flow-drugflowverify-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class FlowDrugflowverifyViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  /** 审批流数据 */
  flowData: Flows;
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;

  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '编号', index: 'id' },
    { title: '审批状态', index: 'status', render: 'status' },
    { title: '客户ID', index: 'customer.id' },
    { title: '客户名称', index: 'customer.name' },
    { title: '货品名称', index: 'goods.name' },
    { title: '货品规格', index: 'goods.type' },
    { title: '核实日期', index: 'verify_date' },
    { title: '核实方法', index: 'verify_type_name' },
    { title: '备注', index: 'memo' },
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
    private _drugFlowVerify: DrugFlowService,
    private _injector: Injector,
    private _flowService: FlowService,
    private _commonService: CommonService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal.create(FlowDrugflowverifyEditComponent, {record: this.record}, {size: 'md'}).subscribe(() => {
      this.refresh();
    });
  }

  /** 上传附件 */
  basicUpload(e): void {
    e.stopPropagation();
    const files = transformUploadFile(deepGet(this.i, 'attach_files'));
    this.modal
    .createStatic(AttachUploadComponent, {
      pkid: deepGet(this.i, 'id'),
      opid: '67022',
      fileLists: files,
      removeCallback: () => this.refresh(),
    }, { size: 'md' }).subscribe(() => {
      this.refresh();
    });
  }

  /**
   * 发起流程
   */
  startFlow(): void {
    this._flowService.startFlow({flow_id: 3, model_id: this.record.id}).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.flowData = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/drug_flow/verify/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.i = null;
        this.record.id = res.data.prev;
        this.refresh();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/drug_flow/verify/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.i = null;
        this.record.id = res.data.next;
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

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/drugflow/drugflowverify/${this.record.id}`);
    // 通知主列表更新
    this.dataSend.notify('drugflowverifyRes');

    // 查看
    this.i = await this._drugFlowVerify.view(this.record.id)
    .toPromise()
    .then(res => res.data).catch(error => console.error(error));
    /** 审批流->如果有审批数据才请求: status 0/1/2  未发起/审批中/办理完 */
    if (deepGet(this.i, '_flow.status') != 0 && deepGet(this.i, '_flow.record_id') != null) {
      await this._flowService.flowCheckData({flow_id: 3, model_id: this.record.id}).subscribe((res) => {
        if (res.code === 0) {
          this.flowData = Object.assign(res.data, {billData: this.i});
        }
      });
    }
  }
}
