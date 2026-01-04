import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { SFSchema, SFSchemaEnumType } from '@delon/form';
import { map } from 'rxjs/operators';
import { TableBasis } from '../../../table-basis';
import { SettlementBgzGoodsUnitpriceEditComponent } from '../edit/edit.component';
import { SettlementBgzGoodsUnitpriceBatchCreateComponent } from '../batch-create/batch-create.component';
import { GoodsUnitPriceService } from '../../../../service/goods_unitprice.service';
import { year } from '../../../../utils/utils-function';

@Component({
  selector: 'app-settlement-goods-unitprice-list',
  templateUrl: './list.component.html',
})
export class SettlementGoodsUnitpriceListComponent extends TableBasis implements OnInit {
  url: string = '/deposit/price/list';
  exportUrl: string = '/deposit/price/export';

  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
  /** 年度筛选数据 */
  filterYearData: SFSchemaEnumType[] = year().map(m => ({ label: `${m}年`, value: m }));

  searchSchema: SFSchema = {
    properties: {
      dept_id: {
        type: 'string',
        title: '部门',
        ui: {
          widget: 'select',
          placeholder: '请选择部门',
          allowClear: true,
          asyncData: () => this._goodsUnitPriceService.queryDeposit().pipe(
            map(m => {
              return m.data.map(v => ({ label: v.name, value: v.id }));
            }),
          ),
        }
      },
      year: {
        type: 'string',
        title: '年度',
        enum: year().map(m => ({ label: `${m}年`, value: m })),
        ui: {
          widget: 'select',
          placeholder: '请选择年度',
          allowClear: true,
        },
      },
      goods_id: {
        type: 'string',
        title: '货品ID',
        ui: {
          placeholder: '请输入货品ID',
        }
      },
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: {
          placeholder: '请输入货品名称',
        }
      },
      goods_type: {
        type: 'string',
        title: '货品规格',
        ui: {
          placeholder: '请输入货品规格',
        }
      },
      goods_no: {
        type: 'string',
        title: '货品批号',
        ui: {
          placeholder: '请输入货品批号',
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '所属公司', index: 'goods.sys_company_name' },
    { title: '年度', index: 'year', renderTitle: 'year' },
    { title: '部门', index: 'dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '货品', index: 'goods.name', render: 'goods', filter: { type: 'keyword', key: 'goods_name' } },
    { title: '货品规格', index: 'goods.type', filter: { type: 'keyword', key: 'goods_type' } },
    { title: '单位', index: 'goods.unit' },
    {
      title: '批号', index: 'goods_no',
      filter: {
        key: 'is_null',
        menus: [{ text: '无批号', value: 1 }, { text: '有批号', value: 2 }],
        multiple: false,
      },
    },
    { title: '正品结算单价', index: 'real_goods_price' },
    { title: '赠品结算单价', index: 'send_goods_price' },
    { title: '备注', index: 'memo', render: 'memo' },
    { title: '创建日期', type: 'date', index: 'created_at' },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      buttons: [
        {
          text: '编辑',
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this.modal.create(SettlementBgzGoodsUnitpriceEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '复制',
          iif: (item) => this.deepGet(item, '_auth.edit'),
          click: (record) => {
            this.modal.create(SettlementBgzGoodsUnitpriceEditComponent, { record, isCopy: true }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _goodsUnitPriceService: GoodsUnitPriceService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(SettlementBgzGoodsUnitpriceEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.reload());
  }

  /** 批量新增 */
  batch_add(): void {
    this.modal
      .createStatic(SettlementBgzGoodsUnitpriceBatchCreateComponent, { i: {} }, { size: 'sm' })
      .subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    let ids: number[] = this.getRowCheckIds();
    this._goodsUnitPriceService.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
}
