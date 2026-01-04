import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { TransfersMoneyRefundmentBailEditComponent } from '../edit/edit.component';
import { TransfersService } from '../../../../service/transfers.service';
import { TransferBzjtkPrint } from '../../../../shared/prints-tpl/transfer-bzjtk/transfer-bzjtk.print';
import { TransferBzjtkSzPrint } from '../../../../shared/prints-tpl/transfer-bzjtk-sz/transfer-bzjtk-sz.print';
import { uploadFile } from '../../../../models/upload/upload-file.model';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { TransfersCheckSingle } from '../../check-single/check-single';
import { PrintTplClass } from '../../../../interface/component/print.interface';
import { filterSysCompany } from '../../../../utils/utils';
import { ACLService } from '@delon/acl';
@Component({
  selector: 'app-transfers-money-refundment-bail-list',
  templateUrl: './list.component.html',
})
export class TransfersMoneyRefundmentBailListComponent extends TableBasis implements OnInit {
  url: string = '/transfer/btk/list';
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
      operator_name: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员(经办人)'
        }
      },
      company_name: {
        type: 'string',
        title: '单位名称',
        ui: {
          placeholder: '请输入单位名称(配送公司)'
        }
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 13).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          placeholder: '请选择流程步骤',
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
        }
      },
      dept_id: {
        title: '部门',
        type: 'string',
        enum: this.cacheService.getNone('dept'),
        ui: {
          allowClear: true,
          showSearch: true,
          widget: 'tree-select',
          placeholder: '选择部门',
          dropdownStyle: { height: '52vh' },
          defaultExpandAll: true,
        }
      },
      manager_name: {
        type: 'string',
        title: '区域经理',
        ui: {
          placeholder: '请输入区域经理'
        }
      },
      bank_account: {
        type: 'string',
        title: '开户名',
        ui: {
          placeholder: '请输入开户名'
        }
      },
      is_tg: {
        type: 'string',
        title: '推广保证金',
        enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }],
        ui: {
          placeholder: '请选择是否是推广保证金',
          widget: 'select',
          allowClear: true,
        },
      },
      bond_type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['BOND.TYPE'],
        ui: {
          placeholder: '请选择类型',
          widget: 'select',
          allowClear: true,
        },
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
        this.router.navigate(['/transfers/refundmment-bail', item.id], { queryParams: this.exportParams });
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
        menus: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id === 13).map((m) => {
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
    {
      title: '类型', index: 'bond_type', render: 'bond_type',
      filter: {
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BOND.TYPE'], 'label', 'value'),
      }
    },
    {
      title: '收款类型', index: 'sk_type_name',
    },
    {
      title: '推广保证金', index: 'is_tg', render: 'is_tg',
      filter: {
        multiple: false,
        menus: [{ text: '是', value: 1 }, { text: '否', value: 0 }],
      }
    },
    { title: '申请日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
    { title: '业务员', index: 'operator.name', render: 'operator', filter: { type: 'keyword', key: 'operator_name' } },
    { title: '部门', index: 'dept.name', render: 'dept' },
    { title: '单位名称', index: 'company.name', render: 'company', filter: { type: 'keyword', key: 'company_name' } },
    { title: '代理区域', index: 'region' },
    { title: '操作品种', index: 'goods.name', render: 'goods' },
    { title: '品种规格', index: 'goods.type' },
    { title: '金额', index: 'amount' },
    { title: '付款原因', index: 'memo', render: 'memo' },
    { title: '区域经理', index: 'manager.name', render: 'manager', filter: { type: 'keyword', key: 'manager_name' } },
    { title: '付款单位开户名', index: 'bank_account', filter: { type: 'keyword' } },
    { title: '付款单位开户行', index: 'bank_deposit' },
    { title: '付款单位银行账号', index: 'bank_no' },
    { title: '更新日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'updated_at', renderTitle: 'updated' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      acl: {
        ability: ['transfer.btk.print', 'transfer.btk.edit']
      },
      buttons: [
        {
          text: (item) => `打印(${item._print_count ? item._print_count : 0})`,
          acl: {
            ability: ['transfer.btk.print']
          },
          click: (record: any) => {
            this.modal.createStatic(record.bond_type == 2 ? TransferBzjtkSzPrint : TransferBzjtkPrint, {
              extraData: record,
              printParams: { type: 13, model_id: record.id }
            }, {
              size: 'md',
              modalOptions: { nzTitle: `打印-${record.bond_type == 2 ? '推广保证金退款申请单' : '保证金退款申请单'}:#${this.deepGet(record, 'id')}` }
            }).subscribe();
          }
        },
        {
          text: '编辑',
          acl: {
            ability: ['transfer.btk.edit']
          },
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this.modal.create(TransfersMoneyRefundmentBailEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
        {
          text: '上传附件',
          acl: {
            ability: ['transfer.btk.edit']
          },
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this._injector.get(uploadFile).uploadFile(record.id, 50006, record.attach_files,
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
      .createStatic(TransfersMoneyRefundmentBailEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 13, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /**
   * 批量打印-审单
   * @returns {void}
   */
  checkSingle(): void {
    this.modal.createStatic(TransfersCheckSingle, {
      printTplClass: <PrintTplClass[]>[{
        class: TransferBzjtkSzPrint,
        term: (item) => item.bond_type == 2,
      }, {
        class: TransferBzjtkPrint,
        term: (item) => item.bond_type != 2,
      }],
      title: '保证金转货款',
      data: this.selectedRows,
      type: 13,
      columns: [
        { title: '编号', index: 'id' },
        { title: '日期', index: 'created_at' },
        { title: '到款方式', index: 'dk_type_name' },
        { title: '配送公司', index: 'company.name' },
        { title: '业务员', index: 'operator.name' },
        { title: '区域经理', index: 'manager.name' },
        { title: '部门', index: 'dept_name' },
        { title: '付款金额', index: 'amount' },
        { title: '转款原因', index: 'memo' },
      ]
    }, { size: 1200 }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._transfersService.btkRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
