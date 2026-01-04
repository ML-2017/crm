import { Component, OnInit, Injector } from '@angular/core';
import { ModalHelper } from '@delon/theme';
import { ResponseListData } from '../../../../interface/basis.interface';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { STColumn } from '@delon/abc';
import { ViewBasis } from '../../../view-basis';
import { getNestAttribute } from '../../../../utils/utils-function';
import { MainDataService } from '../../../../service/main-data.service';
import { BusinessMlistEditDetailComponent } from '../edit-detail/edit-detail.component';
import { BusinessMlistDetailEditComponent } from '../detail-edit/detail-edit.component';

@Component({
  selector: 'app-business-manage-list-view',
  templateUrl: './view.component.html',
  styleUrls: ['../business-manage.view.less'],
})
export class BusinessMlistViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  nest: Function = getNestAttribute;
  /** 细单数据 */
  dataDtl: any;
  goodsDtlUrl = ''
  addressDtlUrl = ''
  /** 当前标签页下标 */
  currentTabIndex: number = 0;
  basicColumns: SVColumn[] = [
    { title: '商业公司名称', index: 'name' },
    { title: '商业公司编码', index: 'ncc.code' },
    { title: '省市区县', index: 'province_name', render: 'region' },
    { title: '发票类型', index: 'invoice_type_name' },
    { title: '打印物流标签', index: 'is_print_of_express', render: 'is_print_of_express' },
    { title: '物流标签简称', index: 'short_name_of_express' },
  ];
  /** 所属公司 */
  dataColumns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: '序号', index: 'id' },
    { title: '所属公司', index: 'sys_company.alias' },
    { title: '停用日期', index: 'end_at', render: 'end_at' },
    { title: '风险预警', index: 'risk_warning_text', render: 'riskWarning' },
    { title: '备注', index: 'remark' },
    {
      title: '操作',
      width: '60px',
      fixed: 'right',
      acl: {
        ability: ['delivery-company.sys-company.operate'],
      },
      buttons: [
        {
          text: '编辑',
          click: record => {
            this.modal
              .createStatic(BusinessMlistEditDetailComponent, { record, type: "edit" }, { size: 'md' })
              .subscribe(() => {
                this.refresh();
              });
          }
        },
      ],
    },
  ];

  /** 锁定货品 */
  goodsColumns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: '货品ID', index: 'id' },
    { title: '所属公司', index: 'sys_company.name' },
    { title: '货品名称', index: 'name', filter: { type: 'keyword', key: 'name' } },
    { title: '货品规格', index: 'type' },
    { title: '包装量', index: 'rel' },
    { title: '单位', index: 'unit' },
  ];

  /**地址管理 */
  addressColumns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    { title: 'ID', index: 'id' },
    { title: '地址类型', index: 'type_text' },
    { title: '收货地址', index: 'address' },
    { title: '状态', render: 'status' },
  ];

  constructor(
    private _mainDataService: MainDataService,
    private _injector: Injector,
    private _modal: ModalHelper,
  ) {
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    this.initHttpRequest();
    this.goodsDtlUrl = `/goods/data/list?lock_delivery_company_id=${this.record.id}`
    this.addressDtlUrl = `/uf/sync/company/address/list?delivery_company_id=${this.record.id}`
  }


  /**
   * @param {number} id
   */
  getDtl(id: number): Promise<ResponseListData> {
    return this._mainDataService.getCompanyCindLit({ delivery_company_id: id }).toPromise();
  }

  /** 标签切换 */
  tabsChange(value): void {
    this.currentTabIndex = value;
    switch (value) {
      case 0:
        break;
      case 1:
      default:
        break;
    }
  }
  /** 刷新数据 */
  refresh(): void {
    this.i = this.dataDtl = null;
    this.initHttpRequest();
    // 通知主列表更新
    this.dataSend.notify('honorcheck');
  }

  /** 上一条 */
  prev(): void {
    console.log('prev');
  }

  /** 下一条 */
  next(): void {
    console.log('next');
  }
  /** 匹配风险预警项 */
  diffWarn(array) {
    if (Array.isArray(array)) {
      array.forEach(ele => {
        ele.risk_warning_text = []
        ele.risk_warning.forEach(value => {
          switch (value) {
            case '1_0':
              ele.risk_warning_text.push({ text: '即将到期', class: 'text-orange pr-sm' });
              break;
            case '1_1':
              ele.risk_warning_text.push({ text: '证照到期', class: 'text-red pr-sm' });
              break;
            case '2_0':
              ele.risk_warning_text.push({ text: '证照即将到期', class: 'text-orange pr-sm' });
              break;
            case '2_1':
              ele.risk_warning_text.push({ text: '证照到期', class: 'text-red pr-sm' });
              break;
            case '3_0':
              ele.risk_warning_text.push({ text: '合同即将到期', class: 'text-orange pr-sm' });
              break;
            case '3_1':
              ele.risk_warning_text.push({ text: '合同到期', class: 'text-red pr-sm' });
              break;
          }
        });
      });
    }
  }

  /** 页面初始化数据请求 */
  async initHttpRequest() {
    // 查看
    this.i = await this._mainDataService.businessManageview(this.record.id)
      .toPromise()
      .then(res => {
        return res.data;
      }).catch(error => console.error(error));

    //明细
    this.dataDtl = await this.getDtl(this.record.id).then(res => res.data)
      .catch(error => console.error(error));
    this.diffWarn(this.dataDtl)
  }
  /** 新增 */
  add() {
    this.modal
      .createStatic(BusinessMlistEditDetailComponent, { i: { delivery_company_id: this.i.id }, type: "add" }, { size: 'md' })
      .subscribe(() => {
        this.refresh();
      });
  }
  /** 新增货品 */
  addGoods() {
    this.modal
      .createStatic(BusinessMlistDetailEditComponent, { i: { delivery_company_id: this.i.id }, type: "add" }, { size: 'md' })
      .subscribe(() => {
        this.refresh()
      });
  }

  /** 删除明细 */
  remove() {
    const ids: number[] = this.getRowCheckIds();
    this._mainDataService.delCompanyBindSys(ids).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }
  /** 删除货品 */
  removeGoods() {
    const ids: number[] = this.getRowCheckIds();
    let params = {
      delivery_company_id: this.i.id,
      goods_ids: ids
    }
    this._mainDataService.delCompanyLockGoods(params).subscribe((res) => {
      if (res.code === 0) {
        this.refresh()
      }
    });
  }

  /**同步所属公司 */
  synchronization() {
    this._mainDataService.companyBindSysSync(this.i.id).subscribe((res) => {
      if (res.code === 0) {
        this.refresh();
      }
    });
  }

  /** 修改状态 */
  changeStatus(row): void {
    row.loading = true;
    this._mainDataService.changeCompanyAddressStatus(row.id).subscribe(res => {
      if (res.code === 0) {
        row.loading = false;
      }
    });
  }

}
