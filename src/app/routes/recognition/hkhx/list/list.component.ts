import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { HKHXService } from '../../../../service/hkhx.service';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { RecognitionHkhxEditTimeComponent } from '../edit-time/edit-time.component';
import { RecognitionHkhxEditComponent } from '../edit/edit.component';
import { filterSysCompany } from '../../../../utils/utils';
@Component({
  selector: 'app-recognition-hkhx-list',
  templateUrl: './list.component.html',
})
export class RecognitionHkhxListComponent extends TableBasis implements OnInit {
  url: string = '/hkhx/list';
  exportUrl: string = '/hkhx/export';

  searchSchema: SFSchema = {
    properties: {
      dh_id: {
        type: 'string',
        title: '电汇ID',
        ui: { placeholder: '请输入电汇ID' },
      },
      cd_id: {
        type: 'string',
        title: '承兑ID',
        ui: { placeholder: '请输入承兑ID' },
      },
      qc_id: {
        type: 'string',
        title: '期初ID',
        ui: { placeholder: '请输入期初ID' },
      },
      zk_id: {
        type: 'string',
        title: '转款ID',
        ui: { placeholder: '请输入转款ID' },
      },
      sg_rk_id: {
        type: 'string',
        title: 'SG认款ID',
        ui: { placeholder: '请输入SG认款ID' },
      },
      sg_qc_id: {
        type: 'string',
        title: 'SG期初ID',
        ui: { placeholder: '请输入SG期初ID' },
      },
      sg_zk_id: {
        type: 'string',
        title: 'SG转款ID',
        ui: { placeholder: '请输入SG转款ID' },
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
        title: '核销类别',
        enum: this.cacheService.getNone('ddl')['HKHX.TYPE'],
        ui: { widget: 'select', placeholder: '请选择核销类型', allowClear: true },
      },
      sale_request_id: {
        type: 'string',
        title: '销售单号',
        ui: { placeholder: '请输入手写单号' },
      },
      creator: {
        type: 'string',
        title: '创建人',
        ui: { placeholder: '请输入创建人' },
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
      uf_dl_no: {
        type: 'string',
        title: '发货单号',
        ui: { placeholder: '请填写发货单号' },
      },
      is_lock: {
        type: 'string',
        title: '是否锁定',
        enum: [{ label: '是', value: 1 }, { label: '否', value: 0 }],
        ui: { widget: 'select', placeholder: '请选择是否锁定', allowClear: true },
      },
      source: {
        type: 'string',
        title: '来源',
        enum: [
          { label: '电汇', value: 1 },
          { label: '承兑', value: 2 },
          { label: '期初', value: 3 }, { label: '转款', value: 4 }
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择来源',
          allowClear: true,
        }
      },
      hx_time_from: {
        type: 'string',
        title: '核销日期',
        ui: {
          widget: 'date',
          end: 'hx_time_to',
          format: 'YYYY-MM-DD',
        }
      },
      hx_time_to: {
        type: 'string',
        title: '核销日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      ddate_from: {
        type: 'string',
        title: '发货日期',
        ui: {
          widget: 'date',
          end: 'ddate_to',
          format: 'YYYY-MM-DD',
        }
      },
      ddate_to: {
        type: 'string',
        title: '发货日期',
        ui: {
          widget: 'date',
          format: 'YYYY-MM-DD',
        }
      },
      cpersonname: {
        type: 'string',
        title: '发货单业务员',
        ui: { placeholder: '请输入发货单业务员' },
      },
      ccusname: {
        type: 'string',
        title: '发货单配送公司',
        ui: { placeholder: '请输入发货单配送公司' },
      },
      k_cpersonname: {
        type: 'string',
        title: '款的业务员',
        ui: { placeholder: '请输入款的业务员' },
      },
      k_ccusname: {
        type: 'string',
        title: '款的配送公司',
        ui: { placeholder: '请输入款的配送公司' },
      },
      is_cash: {
        type: 'string',
        title: '发货状态',
        enum: [
          { label: '已发货', value: 0 },
          { label: '未发货', value: 1 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择发货状态',
          allowClear: true,
        }
      },
      hbj_text: {
        type: 'string',
        title: '行标记',
        ui: { placeholder: '请输入行标记' },
      }
    }
  };
  columns: STColumn[] = [
    { title: '#', index: 'id', type: 'checkbox', fixed: 'left', width: '31px' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', fixed: 'left', width: '66px' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(filterSysCompany(this.cacheService.getNone('companies')), 'label', 'value'),
        multiple: true,
      }
    },
    {
      title: '类别', index: 'type_name',
      filter: {
        key: 'type',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['HKHX.TYPE'], 'label', 'value'),
        multiple: false,
      }
    },
    {
      title: '唯一编号', index: 'identifier', render: 'identifier',
      filter: {
        key: 'source',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('ddl')['HKHX.SOURCE.TYPE'], 'label', 'value'),
        multiple: false,
      },
    },
    {
      title: '来源单号', index: 'source_id', render: 'source_id', filter: { type: 'keyword' }, type: 'link',
    },
    { title: '款的业务员', index: 'source.cpersonname', render: 'cpersonname' },
    { title: '配送公司', index: 'source.ccusname', render: 'ccusname' },
    {
      title: '行标记', index: 'source.hbj', filter: {
        key: 'hbj',
        menus: [
          { text: '有', value: 1 },
          { text: '无', value: 0 },
        ],
        multiple: false,
      }
    },
    { title: '交易日期', index: 'source.jy_date', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '确认日期', index: 'source.verify_at', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '审核日期', index: 'source.updated_at', type: 'date', dateFormat: 'YYYY-MM-DD' },
    { title: '发货部门', index: 'fhd.cdepname', render: 'dept' },
    { title: '业务员', index: 'fhd.cpersonname', render: 'fhd_cpersonname' },
    { title: 'ERP发货单配送公司', index: 'fhd.ccusname', render: 'fhd_ccusname' },
    { title: '发货日期', index: 'fhd.ddate', type: 'date', dateFormat: 'YYYY-MM-DD', renderTitle: 'fhTime' },
    { title: 'ERP发货单号', index: 'uf_dl_code' },
    { title: 'ERP发货单行编码', index: 'fhd_auto_id', render: 'fhd_auto_id' },
    { title: '发货单同步ID', index: 'fhd_id', render: 'fhd_id' },
    { title: '核销金额', sort: true, index: 'amount' },
    { title: '区域经理', index: 'fhd.cstname', render: 'cstname' },
    { title: '存货编码', index: 'fhd.cinvcode' },
    { title: '存货名称', index: 'fhd.cinvname' },
    { title: '规格', index: 'fhd.cinvstd' },
    { title: '批号', index: 'fhd.cbatch' },
    { title: '含税单价', index: 'fhd.itaxunitprice' },
    {
      title: '核销盒数', index: 'fhd.sale_request_dtl.deal_price',
      format: (record) => {
        return (parseFloat(record.fhd ? record.fhd.hx_money : 0) / parseFloat(record.fhd ? record.fhd.itaxunitprice : 1)).toFixed(2);
      }
    },
    { title: 'JS价', index: 'fhd.deal_price' },
    { title: '创建人', index: 'creator.name', render: 'creator', filter: { key: 'creator', type: 'keyword' } },
    { title: '核销时间', index: 'created_at', renderTitle: 'hxTime' },
    { title: '备注', index: 'memo', render: 'memo' },
    {
      title: '锁定', index: 'lock', render: 'lock', className: 'text-center', fixed: 'right', width: '70px',
      filter: {
        key: 'is_lock',
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      }
    },
  ];

  constructor(
    private _hkhxService: HKHXService,
    private _injector: Injector) {
    super(_injector);
    this.activatedRoute.queryParams.subscribe(params => {
      if (Object.keys(params).length != 0) {
        this.listQueryParams = params;
        setTimeout(() => {
          this.reload();
        }, 100);
      }
    });
  }

  ngOnInit(): void {
    this.STConfig.scroll = { x: 'max-content' };
  }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(RecognitionHkhxEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /**
   * 修改核销日期
   */
  editHxDate(): void {
    this.modal.createStatic(RecognitionHkhxEditTimeComponent, {
      i: {},
      ids: this.selectedRows.map(v => v.id),
    }, { size: 'sm' }).subscribe(() => this.reload());
  }

  /**
   * 跳转路由查询指定电汇ID
   */
  dhclick(id: number, sys_company_id: number): void {
    this.router.navigate(['recognition/paymentconfirmlist'], { queryParams: { id: id, sys_company_id: sys_company_id, pi: 1 } });
  }

  /**
   * 跳转路由查询指定承兑ID
   */
  cdclick(id: number, sys_company_id: number): void {
    this.router.navigate(['recognition/honorcheckitem'], { queryParams: { id: id, sys_company_id: sys_company_id, pi: 1 } });
  }

  /**
   * 跳转路由查询指定期初ID
   */
  qcclick(id: number): void {
    this.router.navigate(['recognition/beginbalance'], { queryParams: { id: id, pi: 1 } });
  }

  /**
   * 跳转路由查询指定转款ID
   */
  zkclick(id: number, sys_company_id: number): void {
    this.router.navigate(['transfers/transfer'], { queryParams: { keyword: id, sys_company_id: sys_company_id, pi: 1 } });
  }
  /**
 * 跳转路由查询指定转款ID
 */
  sgZkclick(id: number): void {
    this.router.navigate(['/sg-recognition/sg-transfer'], { queryParams: { id: id, pi: 1 } });
  }
  /**
* 跳转路由查询指定转款ID
*/
  sgRkclick(id: number): void {
    this.router.navigate(['/sg-recognition/affirm-fund-list'], { queryParams: { id: id, pi: 1 } });
  }
  /**
 * 跳转路由查询指定转款ID
 */
  sgQcclick(id: number): void {
    this.router.navigate(['/sg-recognition/sg-beginbalance'], { queryParams: { id: id, pi: 1 } });
  }

  /** 锁定 */
  lock(isLock: 0 | 1): void {
    const ids: number[] = this.getRowCheckIds();
    this._hkhxService.hkhxLock(ids, isLock).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._hkhxService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

  sourceClick(type, id) {
    switch (type) {
      case 0:
        this.router.navigate(['/marketing/salereq', id]);
        break;
      case 1:
        this.router.navigate(['/transfers/customer-payment', id]);
        break;
      case 2:
        this.router.navigate(['/transfers/transfer-payment', id]);
        break;
      case 3:
        this.router.navigate(['/transfers/sale-payment', id]);
        break;
      case 4:
        this.router.navigate(['/transfers/money-turn-margin', id]);
        break;
      case 5:
        this.router.navigate(['/transfers/margin-turn-money', id]);
        break;
      case 6:
        this.router.navigate(['/transfers/refundmment-bail', id]);
        break;
      case 7:
        this.router.navigate(['/sg-recognition/sg-transfer-apply', id]);
        break;
      case 8:
        this.router.navigate(['/sg-recognition/sg-refund-apply', id]);
        break;
      default:
        this.errorService.message.info('不是有效单号');
        break;
    }
  }
}
