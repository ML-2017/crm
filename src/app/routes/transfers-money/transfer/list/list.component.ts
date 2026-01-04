import { Component, OnInit, Injector, ViewChild } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { RecognitionBase } from '../../../recognition/recognition.base';
import { TransfersService } from '../../../../service/transfers.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { TransfersMoneyTransferEditComponent } from '../edit/edit.component';
import { filterSysCompany } from '../../../../utils/utils';
import { AsyncExportComponent } from '../../../../shared/components/async-export/async-export.component';
@Component({
  selector: 'app-transfers-money-transfer-list',
  templateUrl: './list.component.html',
})
export class TransfersMoneyTransferListComponent extends RecognitionBase implements OnInit {
  url: string = '/transfer/payment/list';
  exportUrl: string = '/transfer/payment/export';
  @ViewChild(' asyncExport', { static: true })
  asyncExport: AsyncExportComponent;
  searchSchema: SFSchema = {
    properties: {
      req_id: {
        type: 'string',
        title: '来源单号',
        ui: {
          placeholder: '请输入来源单号'
        }
      },
      req_type: {
        type: 'string',
        title: '来源单据名称',
        enum: this.cacheService.getNone('ddl')['TRANSFER.REQ_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择来源单据名称'
        },
      },
      dk_type: {
        type: 'string',
        title: '到款方式',
        enum: this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择到款方式'
        },
      },
      kx_type: {
        type: 'string',
        title: '款项类型',
        enum: this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'],
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择款项类型'
        },
      },
      operator_name: {
        type: 'string',
        title: '客户',
        ui: {
          placeholder: '请输入客户名称'
        }
      },
      company_name: {
        type: 'string',
        title: '配送公司',
        ui: {
          placeholder: '请输入配送公司'
        }
      },
      dept_name: {
        type: 'string',
        title: '部门名称',
        ui: {
          placeholder: '请输入部门名称'
        }
      },
      manager_name: {
        type: 'string',
        title: '区域经理',
        ui: {
          placeholder: '请输入区域经理'
        }
      },
      available_amount_gt_0: {
        type: 'string',
        title: '可用金额',
        enum: [
          { label: '有余额', value: 1 },
          { label: '无余额', value: 0 },
        ],
        ui: { widget: 'select', allowClear: true, placeholder: '请选择' },
      },
      'sys_company_id[]': {
        type: 'string',
        title: '所属公司',
        enum: filterSysCompany(this.cacheService.getNone('companies')),
        ui: {
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
          placeholder: '请选择所属公司'
        },
      },
    }
  };

  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox', fixed: 'left' },
    { title: 'ID', index: 'id', fixed: 'left' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    { title: '配送公司', index: 'company.name', render: 'company', filter: { type: 'keyword', key: 'company_name' } },
    { title: '客户', index: 'operator.name', render: 'operator', filter: { type: 'keyword', key: 'operator_name' } },
    { title: '部门', index: 'dept.name', render: 'dept', filter: { type: 'keyword', key: 'dept_name' } },
    { title: '区域经理', index: 'manager.name', render: 'manager', filter: { type: 'keyword', key: 'manager_name' } },
    { title: '金额', index: 'amount' },
    { title: '核销金额', index: 'hx_money', render: 'hx_money' },
    {
      title: '可用金额', index: 'no_hx_money',
      filter: {
        key: 'available_amount_gt_0',
        menus: [
          { text: '有余额', value: 1 },
          { text: '无余额', value: 0 },
        ],
        multiple: false,
      },
      key: 'no_hx_money',
      statistical: { type: 'sum', currency: false },
    },
    {
      title: '到款方式', index: 'dk_type_name',
      filter: {
        key: 'dk_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TRANSFER.DK_TYPE'], 'label', 'value'),
      }
    },
    {
      title: '款项类型', index: 'kx_type_name',
      filter: {
        key: 'kx_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TRANSFER.KX_TYPE'], 'label', 'value'),
      }
    },
    {
      title: '来源单据名称', index: 'req_type_name', filter: {
        key: 'req_type',
        multiple: false,
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['TRANSFER.REQ_TYPE'], 'label', 'value'),
      }
    },
    { title: '生单状态', index: 'sd_state', render: 'sd_state' },
    {
      title: '来源单号', index: 'req_id', type: 'link',
      click: (item) => {
        switch (item.req_type) {
          case 1: // 客户到款通知单
            this.router.navigate(['transfers/customer-payment'], { queryParams: { keyword: item.req_id, pi: 1 } });
            break;
          case 2: // 营销转款申请单
            this.router.navigate(['transfers/transfer-payment'], { queryParams: { keyword: item.req_id, pi: 1 } });
            break;
          case 3: // 营销付款申请单
            this.router.navigate(['transfers/sale-payment'], { queryParams: { keyword: item.req_id, pi: 1 } });
            break;
          case 4: // 货款转保证金
            this.router.navigate(['transfers/money-turn-margin'], { queryParams: { keyword: item.req_id, pi: 1 } });
            break;
          case 5: // 保证金转货款
            this.router.navigate(['transfers/margin-turn-money'], { queryParams: { keyword: item.req_id, pi: 1 } });
            break;
          case 6: // 保证金退款
            this.router.navigate(['transfers/refundmment-bail'], { queryParams: { keyword: item.req_id, pi: 1 } });
            break;
          default:
            this.errorService.message.info('不是有效单号');
            break;
        }
      }
    },
    { title: '创建人', index: 'creator.name', render: 'creator' },
    { title: '创建日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'created_at' },
    { title: '更新日期', type: 'date', dateFormat: 'YYYY-MM-DD', index: 'updated_at' },
    {
      title: '操作',
      fixed: 'right',
      width: '60px',
      buttons: [
        {
          text: '编辑',
          acl: {
            ability: ['transfer.payment.edit']
          },
          iif: (item) => item._auth.edit,
          click: (record) => {
            this.modal.create(TransfersMoneyTransferEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    public transfersService: TransfersService) {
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

  ngOnInit(): void { }

  add(): void {
    this.modal
      .createStatic(TransfersMoneyTransferEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this.transfersService.zkRemove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /**
 * 查看
 * @param {any} data 行数据
 */
  viewPage(data): void {
    this.router.navigate(['recognition/hkhx'], {
      queryParams: { zk_id: data.id, pi: 1 },
    });
  }
}
