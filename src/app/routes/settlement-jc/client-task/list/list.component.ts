import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { FlowService } from '../../../../service/flow.service';
import { SettlementJcService } from '../../../../service/settlement-jc.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { Observable } from 'rxjs';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { SettlementApplyJcClientTaskEditComponent } from '../edit/edit.component';
import { ACLService } from '@delon/acl';

import {
  transformUploadFile,
  transformSTColumnFilterMenu,
} from '../../../../utils/utils-function';
@Component({
  selector: 'app-settlement-jc-client-task',
  templateUrl: './list.component.html',
})
export class SettlementApplyJcClientTaskListComponent extends TableBasis
  implements OnInit {
  url: string = `/centralized_procurement/list`;
  /** 当前标签下标 */
  tabIndex: number = 1;
  /** 标签 */
  tabs: any[] = [
    { name: '所有单据' },
    { name: '待我审批' },
  ];
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      promoter_name: {
        type: 'string',
        title: '推广人',
        ui: { placeholder: '请输入推广人' },
      },
      province_name: {
        type: 'string',
        title: '省份',
        ui: { placeholder: '请输入省份' },
      },
      goods_class_name: {
        type: 'string',
        title: '品类',
        ui: { placeholder: '请输入品类' },
      },
      protocol_number: {
        type: 'string',
        title: '协议编码',
        ui: { placeholder: '请输入协议编码' },
      },
      effective_date: {
        type: 'string',
        title: '效期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      terminal_name: {
        type: 'string',
        title: '终端名称',
        ui: { placeholder: '请输入终端名称' },
      },
    },
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      sort: { default: 'descend' },
      index: 'id',
      render: 'id',
      width: '60px',
      fixed: 'left',
    },
    { title: '附件', index: 'attach', render: 'attach' },
    {
      title: '流程',
      index: 'flow_status',
      render: 'flow_status',
      filter: {
        key: 'flow_process',
        menus: this.cacheService
          .getNone<any[]>('flow_process')
          .filter(v => v.flow_id == 22)
          .map(m => {
            return { text: m.name, value: m.id };
          }),
        multiple: true,
      },
    },
    { title: '版本/原单', index: 'version', render: 'version' },
    {
      title: '所属公司',
      index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(
          this.cacheService.getNone('companies'),
          'label',
          'value',
        ),
        multiple: false,
      },
    },
    { title: '区域经理', index: 'creator.name', render: 'creator' },
    { title: '省份', index: 'province.name' },
    { title: '推广人', index: 'promoter.name', render: 'promoter' },
    { title: '品类', index: 'goods_class.name', render: 'goods_class' },
    { title: '协议编号', index: 'protocol_number' },
    { title: '效期', index: 'validated_month', render: 'validated_month' },
    { title: '保证金', index: 'bond_total' },
    { title: '总基础销量（片）', index: 'basis_sales_volume_total' },
    { title: '总任务量（片）', index: 'task_total' },
    { title: '备案日期', index: 'record_date' },
    { title: '部门', render: 'dept', index: 'dept.name' },
    { title: '台账ID', index: 'ledger_id' },
    { title: '创建时间', sort: true, index: 'created_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'operate text-nowrap',
      buttons: [
        {
          acl: {
            ability: ['centralized_procurement_task.edit']
          },
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(SettlementApplyJcClientTaskEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '复制',
          iif: (item) => item._auth.copy,
          click: record => {
            this.modal.create(SettlementApplyJcClientTaskEditComponent, { record, isCopy: true }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '上传附件',
          iif: (item) => item._auth.edit,
          click: record => {
            this.uploadFile(record.id, record.attach_files, () =>
              this.reload(),
            ).subscribe(() => this.reload());
          },
        },
        {
          acl: {
            ability: ['centralized_procurement_task.change']
          },
          text: '变更',
          pop: {
            title: '确定要变更吗？',
          },
          iif: (item) => item._auth.change,
          click: record => {
            this._settlementJcService.centralizedProcurementChange(record.id).subscribe(res => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        },
        {
          acl: {
            ability: ['centralized_procurement_task.abandon']
          },
          text: () => `<span class="red">废除</span>`,
          pop: {
            title: '确定要废除吗？',
          },
          iif: (item) => item._auth.abandon,
          click: record => {
            this._settlementJcService.centralizedProcurementAbandon(record.id).subscribe(res => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        },
        {
          acl: {
            ability: ['centralized_procurement_task.active']
          },
          text: '激活',
          pop: {
            title: '确定要激活吗？',
          },
          iif: (item) => item._auth.activate,
          click: record => {
            this._settlementJcService.centralizedProcurementActivate(record.id).subscribe(res => {
              if (res.code === 0) {
                this.reload();
              }
            });
          },
        },
      ],
    },
  ];

  constructor(
    private _injector: Injector,
    private _modalServ: NzModalService,
    private _flowService: FlowService,
    private _aclService: ACLService,
    private _settlementJcService: SettlementJcService,
  ) {
    super(_injector);
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params, this.listQueryParams);
      });
    }
    if (this.canXsjlAcl) {
      this.tabIndex = 0;
    }

    this.listQueryParams['me_check'] = this.tabIndex;
  }

  /**
   * 标签页当前激活
   * @param {number} index
   */
  tabSelectIndexChange(index: number): void {
    this.listQueryParams['me_check'] = index;
    this.reload();
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SettlementApplyJcClientTaskEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  /**
    * 上传附件
    * @param {number} pkid 对应记录ID
    * @param {string[]} files 附件地址
    * @param {FUnction} removeCallback 删除附件成功后的回调
    * @param {Function} callback 关闭模态框的回调
    * @returns {boolean} 成功返回true
    */
  uploadFile(
    pkid: number,
    files: string[],
    removeCallback?: Function,
    callback?: Function,
  ): Observable<boolean> {
    const f = transformUploadFile(files);
    return this.modal.createStatic(
      AttachUploadComponent,
      {
        pkid: pkid,
        opid: '140001',
        fileLists: f /*fileType: 'image/png,image/jpeg,image/bmp'*/,
        removeCallback: removeCallback,
      },
      {
        size: 'md',
        modalOptions: {
          nzOnCancel: () => {
            if (typeof callback === 'function') {
              callback();
            }
          },
        },
      },
    );
  }


  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal
      .createStatic(
        ApproveFlowWarpComponent,
        { flowId: 22, data: rowData },
        { size: 480 },
      )
      .subscribe(() => this.reload());
  }




  /**
   * 查看
   * @param {any} item
   */
  view(item: any): void {
    this.router.navigate(['/settlement-jc/client-task', item.id], {
      queryParams: this.exportParams,
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._settlementJcService.removeCentralizedProcurement(ids).subscribe(res => {
      if (res.code === 0) {
        this.reload();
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
}
