import { Component, OnInit, AfterViewInit, Injector } from '@angular/core';
import { RecognitionService } from '../../../../service/recognition.service';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { isEmpty } from 'lodash';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { RecognitionBeginbalanceEditComponent } from '../edit/edit.component';
import { RecognitionBeginbalanceRechargeEditComponent } from '../recharge-edit/recharge-edit.component';
import { filterSysCompany } from '../../../../utils/utils';

@Component({
  selector: 'app-recognition-beginbalance-list',
  templateUrl: './list.component.html',
})
export class RecognitionBeginbalanceListComponent extends TableBasis implements OnInit, AfterViewInit {
  url: string = `/begin_balance/list`;
  /** 导出栏目配置 */
  exportColumns: STColumn[] = [];

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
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
      operator_name: {
        type: 'string',
        title: '业务员',
        ui: { placeholder: '请输入业务员' },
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
      type: {
        type: 'string',
        title: '类型',
        enum: this.cacheService.getNone('ddl')['BEGIN_BALANCE.TYPE'],
        ui: {
          placeholder: '请选择类型',
          widget: 'select',
          allowClear: true,
        },
      },
      status: {
        type: 'string',
        title: '状态',
        enum: this.cacheService.getNone('ddl')['BEGIN_BALANCE.STATUS'],
        ui: {
          placeholder: '请选择状态',
          widget: 'select',
          allowClear: true,
        },
      },
      create_date_from: {
        type: 'string',
        title: '创建日期',
        ui: {
          widget: 'date',
          end: 'create_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      create_date_to: {
        type: 'string',
        title: '创建日期',
        ui: {
          widget: 'date',
          end: 'create_date_to',
          format: 'YYYY-MM-DD',
        }
      },
      delivery_company_name: {
        type: 'string',
        title: '配送公司',
        ui: { placeholder: '请输入配送公司' },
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
        multiple: true,
      }
    },
    { title: '部门', index: 'dept', render: 'dept' },
    { title: '业务员', index: 'operator', render: 'operator', filter: { type: 'keyword', key: 'operator_name', } },
    { title: '配送公司', index: 'company', render: 'company' },
    {
      title: '类型', index: 'type_name',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BEGIN_BALANCE.TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '账款余额', sort: true, index: 'zk_money' },
    { title: '保证金', sort: true, index: 'bzj_money' },
    {
      title: '状态', index: 'status_name',
      filter: {
        key: 'status',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['BEGIN_BALANCE.STATUS'], 'label', 'value'),
        multiple: false,
      }
    },
    { title: '创建日期', sort: true, type: 'date', index: 'created_at' },
    { title: '更新日期', sort: true, type: 'date', index: 'updated_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['beginbalance.edit']
      },
      buttons: [
        {
          text: '编辑',
          click: (record) => {
            this.modal.create(RecognitionBeginbalanceEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '充值',
          click: (record) => {
            this.modal.createStatic(RecognitionBeginbalanceRechargeEditComponent, { record }, { size: 400 }).subscribe(() => this.reload());
          }
        },
        {
          text: '核销',
          iif: (item) => item._auth.hx,
          click: (record) => {
            // 自动筛选出同部门、业务员、配送公司、核销状态为未核销、付款方式为“部门借支、有推广保证金授信、无推广保证金授信、非两票制客户授信”的数据。
            this.router.navigateByUrl(
              `/marketing/invoice?&dept_ids[]=${record.creator.dept_id}&operator_id=${record.operator_id}&delivery_company_id=${record.delivery_company_id}`,
            );
          }
        },
      ]
    }
  ];

  constructor(
    private _recognitionService: RecognitionService,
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
    this.STConfig.req.lazyLoad = true;
    /** 导出栏目设置 */
    this.columns.forEach(item => {
      if (item.index != 'company' && item.index != 'operator' && item.index != 'dept') {
        this.exportColumns.push(item);
      }
      if (item.index === 'operator') {
        this.exportColumns.push({
          title: '业务员',
          index: 'operator.name',
        });
      }
      if (item.index === 'company') {
        this.exportColumns.push({
          title: '配送公司',
          index: 'delivery_company.name',
        });
      }
      if (item.index === 'dept') {
        this.exportColumns.push({
          title: '部门',
          index: 'dept.name',
        });
      }
    });
  }

  /** 新增 */
  add() {
    this.modal
      .createStatic(RecognitionBeginbalanceEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  ngAfterViewInit(): void {
    if (isEmpty(this.listQueryParams) || this.listQueryParams.operator_name) {
      setTimeout(() => {
        this.reload();
      }, 100);
    }
  }

  /**
   * 查看
   * @param {any} data 行数据
   */
  viewPage(data): void {
    this.router.navigate(['/recognition/beginbalance', data.id], { queryParams: this.exportParams });
  }

  /**
   * 删除
   * @param {Object} record
   */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._recognitionService.removeBegin(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
