import { Component, OnInit, Injector } from '@angular/core';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { DrugFlowService } from '../../../../service/drugflow.service';
import { ViewBasis } from '../../../view-basis';
import { STColumn } from '@delon/abc';
import { CommonService } from '../../../../service/common.service';
import { FlowDrugflowDetailEditComponent } from '../detail-edit/detail-edit.component';
import { FlowDrugflowEditComponent } from '../edit/edit.component';
import { ImportFileComponent } from '../../../../shared/components/import-file/import-file.component';

@Component({
  selector: 'app-flow-drugflow-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.less'],
})
export class FlowDrugflowViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  dtlUrl: string = null;
  i: any;
  /** 基础数据配置 */
  basicColumns: SVColumn[] = [
    { title: '区域经理', index: 'creator.name' },
    { title: '部门名称', index: 'creator.dept_name' },
    { title: '业务员', index: 'customer.name', render: 'customer' },
    { title: '省份', index: 'province' },
    { title: '城市', index: 'city' },
    { title: '流向', index: 'flow_type_name' },
    { title: '商业配送公司', index: 'delivery_company', render: 'delivery_company' },
    { title: '备注', index: 'memo' },
    { title: '创建时间', index: 'created_at' },
    { title: '更新时间', index: 'updated_at' },
  ];

  /** 流向详情 */
  dtlColumns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id', width: '100px' },
    { 
      title: '状态', 
      index: 'status',
      type: 'badge',
      width: '120px',
      badge: {
        0: {text: '失败', color: 'error'},
        1: {text: '已成功', color: 'success'},
        2: {text: '已正式流向', color: 'processing'},
      }
    },
    { title: '状态说明', index: 'status_remark', render: 'status_remark', width: '200px' },
    { title: '配送日期', index: 'delivery_date', width: '150px' },
    { title: '终端名称', index: 'terminal_name', width: '180px', render: 'terminal' },
    { title: '货品信息', index: 'goods_name', width: '260px', render: 'goods' },
    { title: '货品销售单价', index: 'goods_sale_price', width: '100px' },
    { title: '流向数量', index: 'quantity', width: '100px' },
    { title: '货品批号', index: 'goods_package', width: '100px' },
    { title: '销售申请单号', index: 'sale_request_id', width: '100px' },
    { title: '发货单号', index: 'uf_dl_code', width: '100px' },
    { 
      title: '操作', 
      width: '60px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(FlowDrugflowDetailEditComponent, {record}, {size:'md'}).subscribe(() => this.reload());
          } 
        },
      ],
    },
  ];

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
    { title: '职位', index: 'creator.position' },
  ];

  constructor(
    private _injector: Injector,
    private _commonService: CommonService,
    private _drugFlowService: DrugFlowService
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    this.initHttpRequest();
  }

  /**
   * 导入
   * @param {number} id 导入记录ID
   */
  importFile(): void {
    this.modal
      .createStatic(ImportFileComponent, { title: "流向", tempUrl: '/drug_flow/download_tpl', fileName: 'liuxiang', url: `/drug_flow/dtl/import?drug_flow_id=${this.i.id}` }, {size: 'sm'})
      .subscribe(() => {
        this.refresh();
        this.dataSend.notify('drugflowRes');
      });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }
  
  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/drug_flow/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.i = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/drug_flow/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.i = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  /**
   * 验证状态
   * @param {MouseEvent} $event
   */
  validateStatus($event: MouseEvent): void {
    let ids: number[] = this.getRowCheckIds();
    this._drugFlowService.validateStatus(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }

  /**
   * 生成正式流向
   * @param {MouseEvent} $event 
   */
  leadMany($event: MouseEvent): void {
    let ids: number[] = this.getRowCheckIds();
    this._drugFlowService.informalLeadMany(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }
  
  /** 删除 */
  removeDtl() {
    let ids: number[] = this.getRowCheckIds();
    this._drugFlowService.informalDtlRemove(ids).subscribe((res) => {
      if(res.code === 0) {
        this.reload();
      }
    });
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal.create(FlowDrugflowEditComponent, {record: this.record}, {size:'md'}).subscribe((boolean) => {
      if(boolean) {
        this.initHttpRequest();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/drugflow/import/${this.record.id}`);
    // 导入详情请求地址
    this.dtlUrl = `/drug_flow/dtl/list?id=${this.record.id}`;
    // 查看
    this.i = await this._drugFlowService.informalView(this.record.id)
    .toPromise()
    .then(res => res.data).catch(error => console.error(error));
  }
}
