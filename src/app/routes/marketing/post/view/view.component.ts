import { Component, OnInit, Injector, ViewChild, TemplateRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NzModalService, NzTableComponent, NzModalRef } from 'ng-zorro-antd';
import { TableColumn } from '../../../../interface/table-column.interface';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { PostRecordDtlForm } from '../../../../interface/from.interface';
import { ViewBasis } from '../../../view-basis';
import { SFSchemaEnumType } from '@delon/form';
import { ResponseListData } from '../../../../interface/basis.interface';
import { transformSFSchemaEnumType, getSysDdlShowName } from '../../../../utils/utils-function';
import { CourierService } from '../../../../service/courier.service';
import { CommonService } from '../../../../service/common.service';
import { MarketingPostEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-marketing-post-view',
  templateUrl: './view.component.html',
  styleUrls: ['../post.less'],
})
export class MarketingPostViewComponent extends ViewBasis implements OnInit {
  i: any;
  recordDtl: any = [];
  record: any = {};
  /** 操作 */
  isEidt: boolean;
  /** 当前编辑快递细单ID */
  currentRecordDtlId: number;
  /** 标题 */ 
  title: string = '查看';
  /** 快递细单模态框 */
  nzmodal: NzModalRef;
  /** 文档类型 */
  docType: SFSchemaEnumType[] = transformSFSchemaEnumType(this.cacheService.getNone('ddl')['POST.DOC_TYPE'], 'label', 'value');
  /** 新增快递细单内容 */
  @ViewChild('modelContent', { static: true }) modelContent: TemplateRef<any>;
  /** 快递细单表格 */
  @ViewChild('recordTable', { static: false }) recordTable: NzTableComponent;
  recordForm: FormGroup;
  getSysDdlShowName: Function = getSysDdlShowName;
  /** 基础 */
  basicColumns: SVColumn[] = [
    { title: '客户', index: 'customer.name' },
    { title: '区域经理', index: 'creator.name' },
    { title: '快递公司', index: 'company.name' },
    { title: '快递单号', index: 'express_no' },
    { title: '目的地', index: 'destination' },
    { title: '寄件日期', index: 'date' },
    { title: '寄件人', index: 'creator.name' },
    { title: '收件人', index: 'receiver' },
    { title: '收件电话', index: 'phone' },
    { title: '发件地址', index: 'address' },
    { title: '重量类型', index: 'weight_type', render: 'weight_type' },
    { title: '重量(kg)', index: 'weight' },
    { title: '费用', index: 'amount' },
    { title: '邮寄内容', index: 'memo' },
    // { title: '资料份数', index: '' },
    // { title: '票据份数', index: '' },
    // { title: '首营份数', index: '' },
    // { title: '合同份数', index: '' },
    // { title: '出库单份数', index: '' },
    // { title: '涵证份数', index: '' },
    // { title: '其他份数', index: '' },
  ];
  /** 客户 */
  customerColumns: SVColumn[] = [
    { title: 'ID', index: 'customer.id' },
    { title: '姓名', index: 'customer.name' },
    { title: '省份', index: 'customer.province_name' },
    { title: '城市', index: 'customer.city_name' },
    { title: '创建时间', index: 'customer.created_at' },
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
   * 快递公司
   */
  companyColumns: SVColumn[] = [
    { title: 'ID', index: 'company.id' },
    { title: '名称', index: 'company.name' },
    { title: '创建时间', index: 'company.created_at' },
    { title: '更新时间', index: 'company.updated_at' },
  ];
  /** 记录详单 */
  recordColumns: TableColumn[] = [
    { title: 'ID', index: 'id', width: '10%' },
    { title: '文档类型', index: 'doc_type_name', width: '15%' },
    { title: '相关单据', index: 'info', width: '15%' },
    { title: '备注', index: 'memo', width: '30%' },
    {
      title: '操作',
      width: '15%',
      buttons: [
        {
          text: '编辑',
          type: 'edit',
          click: (record) => {
            this.createModal();
            this.isEidt = true;
            this.currentRecordDtlId = record.id;
            this.recordForm.patchValue({
              doc_type: record.doc_type,
              info: record.info,
              memo: record.memo,
            });
          }
        },
        {
          text: '删除',
          type: 'del',
          popconfirm: true,
          click: (record) => {
            this._courierService.removeRecordDtl([record.id]).subscribe((res) => {
              if (res.code === 0) {
                this.getRecordDtl().then(res => this.recordTable.data = res.data);
              }
            });
          }
        },
      ]
    },
  ];

  constructor(
    private _modelService: NzModalService,
    private _fb: FormBuilder,
    private _injector: Injector,
    private _commonService: CommonService,
    private _courierService: CourierService,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
    this.recordForm = this._fb.group({
      doc_type: [null, [Validators.required]],
      info: [null],
      memo: [null],
    });
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  /** 新增快递细单 */
  createModal(): void {
    this.nzmodal = this._modelService.create({
      nzTitle: '新增',
      nzContent: this.modelContent,
      nzFooter: null,
    });
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal.create(MarketingPostEditComponent, {record: this.record}, {size: 'md'}).subscribe((bool) => {
      if (bool) {
        this.refresh();
      }
    });
  }

  /**
   * 提交快递细单
   * @param {PostRecordDtlForm} value
   */
  recordSubmitForm(value: PostRecordDtlForm): void {
    if (this.isEidt) {
      this._courierService.editRecordDtl(this.currentRecordDtlId, value).subscribe((res) => {
        if (res.code === 0) {
          this.initHttpRequest();
          this.isEidt = false;
          this.recordForm.reset();
          this.nzmodal.destroy();
        }
      });
    } else {
      value = Object.assign(value, {record_id: this.record.id});
      this._courierService.addRecordDtl(value).subscribe((res) => {
        if (res.code === 0) {
          this.initHttpRequest();
          this.recordForm.reset();
          this.nzmodal.destroy();
        }
      });
    }
  }

  /**
   * 重置快递细单表单
   * @param {MouseEvent}
   */
  recordFormReset(event: MouseEvent): void {
    event.preventDefault();
    this.recordForm.reset();
  }

  /**
   * 获取快递细单数据
   */
  getRecordDtl(): Promise<ResponseListData> {
    return this._courierService.getRecordDtlList({ record_id: this.record.id })
    .toPromise();
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = this.recordForm = null;
    this.initHttpRequest();
  }

  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/express/record/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.i = this.recordForm = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/express/record/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.i = this.recordForm = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/marketing/post/${this.record.id}`);
    // 查看
    this.i = await this._courierService.viewRecord(this.record.id)
    .toPromise()
    .then(res => res.data).catch(error => console.error(error));

    // 记录详单
    this.recordDtl = await this.getRecordDtl().then(res => res.data)
    .catch(error => console.error(error));
  }
}
