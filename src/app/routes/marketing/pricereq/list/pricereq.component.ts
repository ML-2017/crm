import { Component, OnInit, Injector } from '@angular/core';
import { STColumn, STData } from '@delon/abc';
import { SFSchema } from '@delon/form';
import { TableBasis } from '../../../table-basis';
import { ACLService } from '@delon/acl';
import {
  transformUploadFile,
  transformSTColumnFilterMenu,
} from '../../../../utils/utils-function';
import { Observable } from 'rxjs';
import { isEmpty, first } from 'lodash';
import { AttachUploadComponent } from '../../../other/attach/upload/upload.component';
import { MarketingPricereqEditComponent } from '../../../marketing/pricereq/edit/edit.component';
import { PriceService } from '../../../../service/price.service';
import { FlowService } from '../../../../service/flow.service';
import { ImagesInterface } from '../../../../interface/component/viewer.interface';
import { ApproveFlowWarpComponent } from '../../../../shared/components/approve-flow/approve-flow-wrap.component';

@Component({
  selector: 'app-marketing-pricereq',
  templateUrl: './pricereq.component.html',
})
export class MarketingPricereqComponent extends TableBasis implements OnInit {
  url: string = '/price/request/list';
  /** 当前标签下标 */
  tabIndex: number = 1;
  /** 标签 */
  tabs: any[] = [
    { name: '所有单据' },
    { name: '待我审批' },
  ];

  /** 部门数据 */
  dept_data: any = this.cacheService.getNone('dept');
  /** 附件图片 */
  imagesList: ImagesInterface[] = [];
  /** 附件浏览初始几张开始 */
  initImagesIndex: number = 0;
  searchSchema: SFSchema = {
    properties: {
      id: {
        type: 'string',
        title: 'ID',
        ui: { placeholder: '请输入价格申请单编号' },
      },
      sys_company_id: {
        type: 'string',
        title: '所属公司',
        enum: this.cacheService.getNone('companies'),
        ui: {
          widget: 'select',
          allowClear: true,
          placeholder: '请选择所属公司'
        },
      },
      'dept_ids[]': {
        type: 'string',
        title: '部门信息',
        enum: this.cacheService.getNone('dept'),
        ui: {
          widget: 'fs-tree-select',
          placeholder: '请选择部门信息',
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
      goods_name: {
        type: 'string',
        title: '货品名称',
        ui: { placeholder: '请输入货品名称' },
      },
      goods_type: {
        type: 'string',
        title: '规格',
        ui: { placeholder: '请输入货品规格' },
      },
      customer_id: {
        type: 'string',
        title: '客户ID',
        ui: { placeholder: '请输入客户ID' },
      },
      customer_name: {
        type: 'string',
        title: '客户名称',
        ui: { placeholder: '请输入客户名称' },
      },
      'flow_process[]': {
        type: 'string',
        title: '流程步骤',
        enum: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id == 6).map((m) => {
          return { label: m.name, value: m.id };
        }),
        ui: {
          placeholder: '请选择流程步骤',
          widget: 'select',
          allowClear: true,
          mode: 'multiple',
        }
      },
      adjust_memo: {
        type: 'string',
        title: '调价原因',
        ui: { placeholder: '请输入调价原因' },
      },
      price_type: {
        type: 'string',
        title: '价格类型',
        enum: this.cacheService.getNone('ddl')['PRICE.PRICE_TYPE'],
        ui: {
          placeholder: '请选择价格类型',
          widget: 'select',
          allowClear: true,
        }
      },
    }
  };
  columns: STColumn[] = [
    { title: 'ID', index: 'id', fixed: 'left', type: 'checkbox' },
    {
      title: 'ID',
      index: 'id',
      type: 'link',
      sort: { default: 'descend' },
      width: '60px',
      fixed: 'left',
      click: (record: STData) => {
        this.router.navigate(['/marketing/pricereq', record.id], { queryParams: this.exportParams });
      }
    },
    {
      title: '附件',
      index: 'attach',
      render: 'attach',
      fixed: 'left',
      width: 80,
    },
    {
      title: '所属公司',
      index: 'goods.sys_company.name',
      filter: {
        key: 'sys_company_id',
        menus: transformSTColumnFilterMenu(this.cacheService.getNone('companies'), 'label', 'value'),
        multiple: false,
      },
    },
    {
      title: '审批状态',
      index: 'check_result',
      render: 'check_result',
      filter: {
        key: 'flow_process',
        menus: this.cacheService.getNone<any[]>('flow_process').filter(v => v.flow_id == 6).map((m) => {
          return { text: m.name, value: m.id };
        }),
        multiple: true,
      },
    },
    { title: '客户', render: 'customer', filter: { type: 'keyword', key: 'customer_name' } },
    { title: '部门信息', index: 'dept_goods.goods_dept.name', renderTitle: 'dept', render: 'dept' },
    { title: '货品', index: 'goods.name', render: 'goods', filter: { type: 'keyword', key: 'goods_name' } },
    { title: '货品规格', index: 'goods.type', },
    { title: '申请价', sort: true, index: 'price' },
    { title: 'JS价', sort: true, index: 'deal_price' },
    { title: '基础价', sort: true, index: 'dept_goods.base_price', render: 'base_price', acl: { ability: ['goods.show_base_price'] } },
    { title: '价格类型', index: 'price_type_name', render: 'price_type' },
    { title: '区域经理', render: 'creator' },
    { title: '部门名称', render: 'dept_name' },
    { title: '审批日期', sort: true, type: 'date', index: 'check_at' },
    { title: '调价原因', index: 'adjust_memo' },
    {
      title: '操作',
      fixed: 'right',
      width: '0px',
      className: 'operate text-center text-nowrap',
      acl: {
        ability: ['pricereq.edit']
      },
      buttons: [
        {
          iif: (item) => item._auth.edit,
          text: '编辑',
          click: (record) => {
            this.modal.create(MarketingPricereqEditComponent, { record }, { size: 'md' }).subscribe(() => this.reload());
          }
        },
        {
          text: '上传附件',
          click: record => {
            this.uploadFile(record.id, record.attach_files, () =>
              this.reload(),
            ).subscribe(() => this.reload());
          },
        },
      ]
    }
  ];

  constructor(
    private _injector: Injector,
    private _flowService: FlowService,
    private _aclService: ACLService,
    private _priceService: PriceService) {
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

  /** 标签权限控制 */
  get canXsjlAcl(): boolean {
    return this._aclService.can({ role: ['xsjl'] });
  }

  ngOnInit(): void {
    this.dataSend.listen.subscribe((param) => {
      if (param.event === 'priceReq') {
        this.st.reload();
      }
    });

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

  /** 新增 */
  add(): void {
    this.modal
      .createStatic(MarketingPricereqEditComponent, { i: { id: 0 } }, { size: 'md' })
      .subscribe((id) => {
        this.st.reload();
        this.router.navigate(['/marketing/pricereq', id]);
      });
  }

  /**
   * 审批
   * @param {any} rowData 行数据
   */
  check(rowData: any): void {
    this.modal.createStatic(ApproveFlowWarpComponent, { flowId: 6, data: rowData }, { size: 480 }).subscribe(() => this.reload());
  }

  /** 删除 */
  remove(): void {
    const ids: number[] = this.getRowCheckIds();
    this._priceService.removeReq(ids).subscribe((res) => {
      if (res.code === 0) {
        this.reload();
      }
    });
  }
  comparison(num1, num2): any {
    if (Number(num1) >= Number(num2)) {
      return true
    } else {
      return false
    }
  }

  /**
  * 上传附件
  * @param {number} pkid 对应记录ID
  * @param {string[]} files 附件地址
  * @param {FUnction} removeCallback 删除附件成功后的回调
  * @param {Function} callback 关闭模态框的回调
  * @returns {boolean} 成功返回true
  */
  uploadFile(
    pkid: number,
    files: string[],
    removeCallback?: Function,
    callback?: Function,
  ): Observable<boolean> {
    const f = transformUploadFile(files);
    return this.modal.createStatic(
      AttachUploadComponent,
      {
        pkid: pkid,
        opid: '69001',
        fileLists: f /*fileType: 'image/png,image/jpeg,image/bmp'*/,
        removeCallback: removeCallback,
      },
      {
        size: 'md',
        modalOptions: {
          nzOnCancel: () => {
            if (typeof callback === 'function') {
              callback();
            }
          },
        },
      },
    );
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

  /**
   * 判断是压缩包还是图片
   * @param {string} file_name
   */
  isFileImg(file_name: string): boolean {
    return file_name.indexOf('.rar') !== -1 ? false : true;
  }

  /**
   * 筛选图片
   * @param {any[]} items 被筛选原数组
   * @returns {any} 返回图片列表, 如果有
   */
  filterImages(items): object | any[] {
    const isType = !isEmpty(items) && this.isFileImg(items[0].file_name);
    if (isType) {
      return items.map(val => {
        return { file_name: val.file_name, show_path: val.show_path };
      });
    }
    return {
      file_name: first(items).file_name,
      show_path: first(items).show_path,
    };
  }
}
