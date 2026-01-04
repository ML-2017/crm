import { Component, OnInit, Injector } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd';
import { ViewBasis } from '../../../view-basis';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { DrugStoreService } from '../../../../service/drug-store.service';
import { CommonService } from '../../../../service/common.service';
import { BasisDrugStoreEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-basis-hospital-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class BasisDrugStoreViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  params: any = {};
  i: any;
  basicColumns: SVColumn[] = [
    { title: '药店名称', index: 'name' },
    { title: '药店等级', index: 'level_name' },
    { title: '药店类型', index: 'type_name' },
    { title: '医保类型', index: 'assurance_name' },
    { title: '进货渠道', index: 'in_channel' },
    { title: '重要性', index: 'importance_name' },
    { title: '省市县', index: 'region', render: 'region' },
    { title: '电话', index: 'phone' },
    { title: '地址', index: 'address' },
    { title: '备注', index: 'memo' },
    { title: '状态', index: 'status', render: 'status' },
  ]

  /** 创建人 */
  creatorColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];
  /** 最后修改人 */
  updaterColumns: SVColumn[] = [
    { title: 'ID', index: 'creator.id' },
    { title: '姓名', index: 'creator.name' },
    { title: '部门', index: 'creator.dept_name' },
  ];

  constructor(
    public msgSrv: NzMessageService,
    private _drugStore: DrugStoreService,
    private _injector: Injector,
    private _commonService: CommonService,
  ) { 
    super(_injector);
    this.activatedRoute.params.subscribe((params) => {
      this.record.id = params.id;
    });
  }

  ngOnInit(): void {
    if(this.record.id > 0) {
      this.initHttpRequest();
    }
  }

  /** 编辑基础信息 */
  basicEdit(e): void {
    e.stopPropagation();
    this.modal.create(BasisDrugStoreEditComponent, {record: this.record}, {size:'md'}).subscribe((bool) => {
      if(bool) {
        this.refresh();
      }
    });
  }

  /** 刷新数据 */
  refresh(): void {
    this.i = null;
    this.initHttpRequest();
  }
  
  /** 上一条 */
  prev(): void {
    this._commonService.onPage(`/drugstore/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.i = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      } 
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/drugstore/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.i = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/basis/drug-store/${this.record.id}`);
    // 查看
    this.i = await this._drugStore.view(this.record.id)
    .toPromise()
    .then(res => res.data).catch(error => console.error(error));
  }
}
