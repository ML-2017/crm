import { Component, OnInit, Injector } from '@angular/core';
import { _HttpClient } from '@delon/theme';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { TransfersMoneyTransferPaymentEditComponent } from '../edit/edit.component';
import { TransfersService } from '../../../../service/transfers.service';
import { TransferYxzkPrint } from '../../../../shared/prints-tpl/transfer-yxzk/transfer-yxzk.print';
import { uploadFile } from '../../../../models/upload/upload-file.model';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { TransfersCheckSingle } from '../../check-single/check-single';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { filterSysCompany } from '../../../../utils/utils';
import { ACLService } from '@delon/acl';
@Component({
  selector: 'app-transfers-money-transfer-payment-list',
  templateUrl: './list.component.html',
})
export class TransfersMoneyTransferPaymentListComponent extends TableBasis implements OnInit {
  url: string = '/transfer/yzk/list';
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  /** 当前标签下标 */
  tabIndex: number = 1;
  /** 标签 */
  tabs: any[] = [
    { name: '所有单据' },
    { name: '待我审批' },
  ];
  searchSchema: SFSchema = {
    properties: {
      operator_name_from: {
        type: 'string',
        title: '转出客户',
        ui: {
          placeholder: '请输入转出客户',
        }
      },
      operator_name_to: {
        type: 'string',
        title: '转入客户',
        ui: {
          placeholder: '请输入转入客户',
        }
      },
      company_name_from: {
        type: 'string',
        title: '转出单位',
        ui: {
          placeholder: '请输入转单位',
        }
      },
      company_name_to: {
        type: 'string',
        title: '转入单位',
        ui: {
          placeholder: '请输入转入单位',
        }
      },
      manager_name_from: {
        type: 'string',
        title: '转出区域经理',
        ui: {
          placeholder: '请输入转出区域经理',
        }
      },
      manager_name_to: {
        type: 'string',
        title: '转入区域经理',
        ui: {
          placeholder: '请输入转入区域经理',
        }
      },
      'dept_ids_from[]': {
        type: 'string',
        title: '转入部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          placeholder: '请选择部门',
          widget: 'tree-select',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          showSearch: true,
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      'dept_ids_to[]': {
        type: 'string',
        title: '转出部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          placeholder: '请选择部门',
          widget: 'tree-select',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          showSearch: true,
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      dk_type: {
        type: 'string',
        title: '到款类型',
        enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择到款类型',
        },
      },
      kx_type: {
        type: 'string',
        title: '款项类型',
        enum: this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择款项类型',
        },
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 9).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          placeholder: '请选择流程步骤',
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
        }
      },
      updated_at_from: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          end: 'updated_at_to',
          format: 'YYYY-MM-DD',
        }
      },
      updated_at_to: {
        type: 'string',
        title: '更新日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    {
      title: 'ID', index: 'id', width: '60px', fixed: 'left',
      type: 'link',
      click: (item) => {
        this.router.navigate(['/transfers/transfer-payment', item.id], { queryParams: this.exportParams });
      }
    },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '打印状态', index: '_print_count', format: (item) => `${item._print_count ? '已打印' : '未打印'}`,
      filter: {
        key: 'is_print',
        menus: [{ text: '未打印', value: 0 }, { text: '已打印', value: 1 }],
        multiple: false,
      }
    },
    { title: '附件', index: 'attach', render: 'attach' },
    {
      title: '审批状态',
      index: 'check_result',
      render: 'check_result',
      filter: {
        key: 'flow_process',
        menus: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 9).map((m) => {
          return { text: m.name, value: m.id };
        }),
        multiple: true,
      },
    },
    {
      title: '到款方式', index: 'dk_type_name',
      filter: {
        key: 'dk_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '款项类型', index: 'kx_type_name',
      filter: {
        key: 'kx_type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '生单状态', index: 'sd_state',
      filter: {
        key: 'sd_state',
        menus: [{ text: '未生成', value: 0 }, { text: '已生成', value: 1 }],
        multiple: false,
      }
    },
    { title: '申请日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
    { title: '转出客户', index: 'operator_from.name', render: 'operator_from', filter: { type: 'keyword', key: 'operator_name_from' } },
    { title: '转入客户', index: 'operator_to.name', render: 'operator_to', filter: { type: 'keyword', key: 'operator_name_to' } },
    { title: '转出单位', index: 'company_from.name', render: 'company_from', filter: { type: 'keyword', key: 'company_name_from' } },
    { title: '转入单位', index: 'company_to.name', render: 'company_to', filter: { type: 'keyword', key: 'company_name_to' } },
    { title: '转出区域经理', index: 'manager_from.name', render: 'manager_from', filter: { type: 'keyword', key: 'manager_name_from' } },
    { title: '转出部门', index: 'dept_form.name', render: 'dept_from', filter: { type: 'keyword', key: 'dept_name_from' } },
    { title: '转入区域经理', index: 'manager_to.name', render: 'manager_to', filter: { type: 'keyword', key: 'manager_name_to' } },
    { title: '转入部门', index: 'dept_to.name', render: 'dept_to', filter: { type: 'keyword', key: 'dept_name_to' } },
    { title: '金额', index: 'amount' },
    { title: '转款原因', index: 'memo', render: 'memo' },
    { title: '更新日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'updated_at', renderTitle: 'updated' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: (item) => `打印(${item._print_count ? item._print_count : 0})`,
          acl: {
            ability: ['transfer.yzk.print']
          },
          click: (record: any) => {
            this.modal.createStatic(TransferYxzkPrint, { extraData: record, printParams: { type: 9, model_id: record.id } }, {
              size: 'md',
              modalOptions: { nzTitle: `打印-营销转款申请单:#${this.deepGet(record, 'id')}` }
            }).subscribe();
          }
        },
        {
          text: '编辑',
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this.modal.create(TransfersMoneyTransferPaymentEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '上传附件',
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this._injector.get(uploadFile).uploadFile(record.id, 50002, record.attach_files,
              () => this.reload()).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _aclService: ACLService,
    private _transfersService: TransfersService) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.keyword) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {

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

  add(): void {
    this.modal
      .createStatic(TransfersMoneyTransferPaymentEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 9, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /**
   * 批量打印-审单
   * @returns {void}
   */
  checkSingle(): void {
    this.modal.createStatic(TransfersCheckSingle, {
      printTplClass: TransferYxzkPrint,
      title: '营销转款申请',
      data: this.selectedRows,
      type: 9,
      columns: [
        { title: '编号', index: 'id' },
        { title: '转款日期', index: 'created_at' },
        { title: '到款方式', index: 'dk_type_name' },
        { title: '转出业务员', index: 'operator_from.name' },
        { title: '转入业务员', index: 'operator_to.name' },
        { title: '转出区域经理', index: 'manager_from.name' },
        { title: '转入区域经理', index: 'manager_to.name' },
        { title: '转出单位', index: 'company_from.name' },
        { title: '转入单位', index: 'company_to.name' },
        { title: '付款金额', index: 'amount' },
        { title: '转款原因', index: 'memo' }
      ]
    }, { size: 1400 }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._transfersService.yzkRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
