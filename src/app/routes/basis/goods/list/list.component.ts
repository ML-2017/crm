import { Component, OnInit, Injector } from '@angular/core';
import { STColumn } from '@delon/abc';
import { TableBasis } from '../../../table-basis';
import { SFSchema } from '@delon/form';
import { GoodsService } from '../../../../service/goods.service';
import { BasisGoodsEditComponent } from '../edit/edit.component';
import { transformSTColumnFilterMenu } from '../../../../utils/utils-function';
import { BasisGoodsTaxrateComponent } from '../taxrate/taxrate.component';
import { FullSpinService } from '../../../../shared/components/full-spin/full-spin.service';

@Component({
  selector: 'app-basis-goods-list',
  templateUrl: './list.component.html',
  styleUrls: ['../goods.less'],
  providers: [FullSpinService],
})
export class BasisGoodsListComponent extends TableBasis implements OnInit {
  url: string = '/goods/data/list';

  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入ID' },
      },
      name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      type: {
        type: 'string',
        title: '货品规格',
        ui: { placeholder: '请输入货品规格' },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: { widget: 'select', allowClear: true, placeholder: '请选择所属公司' },
      },
      is_major: {
        type: 'string',
        title: '是否重点产品',
        enum: [
          { label: '是', value: 1 },
          { label: '否', value: 0 },
        ],
        ui: {
          widget: 'select',
          placeholder: '请选择是否重点产品',
          allowClear: true
        }
      },
      approve_no: {
        type: 'string',
        title: '批文号',
        ui: { placeholder: '请输入批文号' },
      },
      nhsa_code: {
        type: 'string',
        title: '医保平台编码',
        ui: { placeholder: '请输入医保平台编码' },
      },
      drug_identifier: {
        type: 'string',
        title: '药品标识码',
        ui: { placeholder: '请输入药品标识码' },
      },
      gtin: {
        type: 'string',
        title: '69码',
        ui: { placeholder: '请输入69码' },
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', sort: { default: 'descend' }, index: 'id', width: '60px', fixed: 'left' },
    {
      title: '所属公司', index: 'sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      }
    },
    { title: '品类信息', index: 'goods_class.name', render: 'goods_class_name' },
    { title: '名称', index: 'name' },
    { title: '规格', index: 'type' },
    { title: '包装量', index: 'rel' },
    { title: '单位', index: 'unit' },
    { title: '税率', index: 'sales_tax_rate' },
    // { title: '附加税', index: 'extra_tax' },
    {
      title: '是否重点产品', index: 'is_major', type: 'tag',
      filter: {
        menus: [
          { text: '是', value: 1 },
          { text: '否', value: 0 },
        ],
        multiple: false,
      },
      tag: {
        0: { text: '否', color: 'red' },
        1: { text: '是', color: 'green' },
      }
    },
    { title: '窜货扣(元/号)', index: 'fleeing_goods_deduct' },
    // { title: '标准产品规则', index: 'stander_spec' },
    {
      title: 'ERP货品信息',
      format: (record) => {
        if (record.materials) {
          return record.materials.map(m => m.ncc && m.ncc.code).join(', ');
        }
        return '';
      }
    },
    { title: '批文号', index: 'approve_no' },
    { title: '医保平台编码', index: 'nhsa_code' },
    { title: '药品标识码', index: 'drug_identifier' },
    { title: '69码', index: 'gtin' },
    { title: '备注', index: 'memo' },
    {
      title: '状态', index: 'status', type: 'tag',
      filter: {
        menus: [
          { text: '启用', value: 1 },
          { text: '禁用', value: 0 },
        ],
        multiple: false,
      },
      tag: {
        0: { text: '禁用', color: 'red' },
        1: { text: '正常', color: 'green' },
      }
    },
    {
      title: '操作',
      width: '0px',
      fixed: 'right',
      acl: {
        ability: ['goods.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(BasisGoodsEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          },
        }
      ]
    }
  ];

  constructor(
    private _goods: GoodsService,
    private _injector: Injector,
    public fullSpinService: FullSpinService) {
    super(_injector);
  }

  ngOnInit(): void { }

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(BasisGoodsEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe(() => this.st.reload());
  }

  /** 上传数据至ERP(ERP) */
  uploadUfERP(): void {
    this.fullSpinService.createOpen();
    this._goods.uploadUfERP().subscribe(null, null, () => this.fullSpinService.close());
  }

  /** 批量修改税率 */
  editTaxRate(): void {
    this.modal
      .createStatic(BasisGoodsTaxrateComponent, { i: {}, goods: this.selectedRows }, { size: 'md' })
      .subscribe(() => {
        this.reload();
        this.selectedRows = [];
      });
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._goods.remove(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }

}
