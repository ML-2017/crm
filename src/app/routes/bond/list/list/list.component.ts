import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { BondListEditComponent } from '../edit/edit.component';
import { BondListEditDtlComponent } from '../edit-dtl/edit-dtl.component';
import { BondListDtlListComponent } from '../dtl-list/dtl-list.component';
import { BondService } from '../../../../service/bond.service';
import { TransfersMoneyRefundmentBailEditComponent } from '../../../transfers-money/refundment-bail/edit/edit.component';
import { TransfersMoneyMarginTurnGoodsMoneyEditComponent } from '../../../transfers-money/margin-turn-goods-money/edit/edit.component';
import { filterSysCompany } from '../../../../utils/utils';
import { BondTransferEditComponent } from '../transfer-edit/edit.component';
import { BondRefundEditComponent } from '../refund-edit/edit.component';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-bond-list-list',
  templateUrl: './list.component.html',
})
export class BondListListComponent extends TableBasis implements OnInit {
  url: string = '/bond/list';
  bondCount: number = 0;
  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');

  searchSchema: SFSchema = {
    properties: {
      operator_name: {
        type: 'string',
        title: '业务员',
        ui: {
          placeholder: '请输入业务员名称',
        },
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门',
          multiple: true,
          defaultExpandAll: true,
          checkable: true,
          allowClear: true,
          dropdownStyle: { 'height': '50vh', 'overflow-y': 'auto' },
        }
      },
      'sys_company_id[]': {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择所属公司'
        },
      },
      type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['BOND.TYPE'],
        ui: {
          widget: 'select',
          placeholder: '请选择类型',
          allowClear: true,
        },
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [{ label: '可使用', value: 1 }, { label: '不可使用', value: 0 }],
        ui: {
          widget: 'select',
          placeholder: '请选择状态',
          allowClear: true,
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    {
      title: '业务员', index: 'operator_name', render: 'operator',
      filter: {
        key: 'operator_name',
        type: 'keyword',
      },
    },
    { title: '部门', index: 'dept_name', render: 'dept', renderTitle: 'dept' },
    {
      title: '类型', index: 'type_name',
      filter: {
        key: 'type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BOND.TYPE'], 'label', 'value'),
      },
    },
    { title: '余额', index: 'money', key: 'money', statistical: { type: 'sum', currency: false } },
    {
      title: '状态', index: 'status', type: 'badge',
      badge: {
        1: { text: '可使用', color: 'success' },
        0: { text: '不可使用', color: 'error' },
      },
      filter: {
        multiple: false,
        menus: [{ text: '可使用', value: 1 }, { text: '不可使用', value: 0 }],
      },
    },
    { title: '创建日期', type: 'date', dateFormat: 'YYYY-MM-DD HH:mm', index: 'created_at' },
    { title: '创建人', index: 'creator', render: 'creator' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      buttons: [
        {
          acl: {
            ability: ['bond.edit']
          },
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(BondListEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          acl: {
            ability: ['bond.dtl.recharge']
          },
          text: '充值',
          click: (record) => {
            this.modal.create(BondListEditDtlComponent, { i: { id: 0 }, mainNo: record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          acl: {
            ability: ['transfer.btk.create']
          },
          text: 'GG退款',
          iif: (item) => item.type != 2,
          click: (record) => {
            this.modal.create(TransfersMoneyRefundmentBailEditComponent, {
              bondTo: true,
              i: {
                id: 0,
                is_tg: record.id,
                operator: {
                  id: record.operator_id,
                  name: record.operator_name,
                },
                creator: record.creator,
                amount: record.can_refund_fee,
                sys_company_id: record.sys_company_id,
                type: record.type
              },
            }, { size: 'md' }).subscribe((data) => {
              if (data.id) {
                this.router.navigate(['/transfers/refundmment-bail', data.id]);
              }
              this.reload();
            });
          }
        },
        {
          acl: {
            ability: ['transfer.bzh.create']
          },
          text: 'GG转款',
          iif: (item) => item.type != 2,
          click: (record) => {
            this.modal.create(TransfersMoneyMarginTurnGoodsMoneyEditComponent, {
              bondTo: true,
              i: {
                id: 0,
                is_tg: record.id,
                operator: {
                  id: record.operator_id,
                  name: record.operator_name,
                },
                amount: record.can_refund_fee,
                sys_company_id: record.sys_company_id,
              },
            }, { size: 'md' }).subscribe((data) => {
              if (data.id) {
                this.router.navigate(['/transfers/margin-turn-money', data.id]);
              }
              this.reload();
            });
          }
        },
        {
          acl: {
            ability: ['sg.tk.button']
          },
          text: 'SG退款',
          click: (record) => {
            this.modal
              .createStatic(BondRefundEditComponent, { i: { id: 0 }, record }, { size: 'md' })
              .subscribe(() => {
                this.st.reload();
              });
          }
        },
        {
          acl: {
            ability: ['sg.zk.button']
          },
          text: 'SG转款',
          iif: (item) => item.type != 2,
          click: (record) => {
            this.modal
              .createStatic(BondTransferEditComponent, { i: { id: 0 }, record }, { size: 'md' })
              .subscribe(() => {
                this.st.reload();
              });
          }
        },
        {
          acl: {
            ability: ['bond.dtl.index']
          },
          text: '明细',
          click: (record) => {
            this.modal.create(BondListDtlListComponent, {
              record, listQueryParams: { tg_bond_id: record.id }
            }, { size: 1300 }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _bondService: BondService,
    private _modal: NzModalService,) {
    super(_injector);
  }

  resprocessCallback(data: STData[]): STData[] {
    this.getBondCount();
    return data;
  }

  ngOnInit(): void {
    this.STConfig.scroll = {};
  }

  /**
   * 主列表点击展开部门
   * @param {any} item 行数据
   */
  developDept(item: any): void {
    item.is_develop_dept = !item.is_develop_dept;
  }

  add(): void {
    this.modal
      .createStatic(BondListEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /**
   * 批量审核
   */
  batchVerify(): void {
    this.modal.createStatic(BondListDtlListComponent, {
      is_verify: true, listQueryParams: { verify: 1 }
    }, { size: 1300 }).subscribe(() => this.reload());
  }

  /** 获取保证金明细待审批数量 */
  getBondCount(): void {
    this._bondService.getBondCount().subscribe((res) => {
      if (res.code === 0) {
        this.bondCount = res.data.count;
      }
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._bondService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
