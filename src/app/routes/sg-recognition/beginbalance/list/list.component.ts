import { Component, OnInit, AfterViewInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { isEmpty } from 'lodash';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { SgRecognitionBeginbalanceEditComponent } from '../edit/edit.component';
import { SgRecognitionBeginbalanceRechargeEditComponent } from '../recharge-edit/recharge-edit.component';
import { filterSysCompany } from '../../../../utils/utils';
import { SgRecognitionService } from '../../../../service/sg-recognition.service';

@Component({
  selector: 'app-recognition-beginbalance-list',
  templateUrl: './list.component.html',
})
export class SgRecognitionBeginbalanceListComponent extends TableBasis implements OnInit, AfterViewInit {
  url: string = `/sg/begin-balance/list`;
  /** 导出栏目配置 */
  exportColumns: STColumn[] = [];

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          placeholder: '请选择所属公司',
          widget: 'select',
          allowClear: true,
        },
      },
      payer: {
        type: 'string',
        title: '打款人',
        ui: { placeholder: '请输入打款人' },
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
          dropdownStyle: {
            'height': '50vh',
            'overflow-y': 'auto',
          },
        }
      },
      skxtype: {
        type: 'string',
        title: '款项类型',
        enum: this.cacheService.getNone('ddl')['SG.PAYMENT.QR.SKXTYPE'],
        ui: {
          placeholder: '请选择款项类型',
          widget: 'select',
          allowClear: true,
        },
      },
      has_ye: {
        type: 'string',
        title: '账款金额',
        enum: [
          { label: '所有', value: null },
          { label: '有余额', value: 1 },
          { label: '无余额', value: 0 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择账款金额类型',
          allowClear: true,
        }
      },
      status: {
        type: 'string',
        title: '状态',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择状态' },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', render: 'id', width: '60px', fixed: 'left' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '款项类型', index: 'skxtype_name',
    },
    { title: '部门名称', index: 'dept', render: 'dept' },
    { title: '打款人', index: 'payer', render: 'payer' },
    {
      title: '余额', sort: true, index: 'zk_money', filter: {
        key: 'has_ye',
        menus: [
          { text: '有余额', value: 1 },
          { text: '无余额', value: 0 },
        ],
        multiple: false,
      },
    },
    {
      title: '状态', index: 'status_name', render: 'status_name', filter: {
        key: 'status',
        multiple: false,
        menus: [
          { text: '正常', value: '1' },
          { text: '禁用', value: '0' },
        ]
      }
    },
    { title: '创建日期', sort: true, type: 'date', index: 'created_at' },
    { title: '更新日期', sort: true, type: 'date', index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          acl: {
            ability: ['sg.begin.balance.edit']
          },
          text: '编辑',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(SgRecognitionBeginbalanceEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          acl: {
            ability: ['sg.begin.balance.recharge']
          },
          text: '充值',
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.createStatic(SgRecognitionBeginbalanceRechargeEditComponent, { record }, { size: 400 }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _sgRecognitionService: SgRecognitionService,
    private _injector: Injector) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.id) {
        this.listQueryParams = params;
        this.params = Object.assign(this.params, this.listQueryParams);
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void {
    if (Object.keys(this.listQueryParams).length < 1) {
      this.activatedRoute.queryParams.subscribe(params => {
        this.listQueryParams = Object.assign({}, params, this.listQueryParams);
      });
    }
    this.STConfig.req.lazyLoad = true;
    /** 导出栏目设置 */
    this.columns.forEach(item => {
      if (item.index != 'dept' && item.index != 'payer') {
        this.exportColumns.push(item);
      }
      if (item.index === 'dept') {
        this.exportColumns.push({
          title: '部门',
          index: 'dept.name',
        });
      }
      if (item.index === 'payer') {
        this.exportColumns.push({
          title: '打款人',
          index: 'payer.name',
        });
      }
    });
  }

  /** 新增 */
  add() {
    this.modal
      .createStatic(SgRecognitionBeginbalanceEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  ngAfterViewInit(): void {
    if (isEmpty(this.listQueryParams)) {
      setTimeout(() => {
        this.reload();
      }, 100);
    }
  }
  changeStatus(row): void {
    row.loading = true;
    this._sgRecognitionService.switchBeginBalance(row.id).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
  }
  /**
   * 查看
   * @param {any} data 行数据
   */
  viewPage(data): void {
    this.router.navigate(['/sg-recognition/sg-beginbalance', data.id], { queryParams: this.exportParams });
  }

  /**
   * 删除
   * @param {Object} record
   */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._sgRecognitionService.deleteBeginBalance(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
