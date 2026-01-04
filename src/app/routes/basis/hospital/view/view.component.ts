import { Component, OnInit, Injector } from '@angular/core';
import { ViewBasis } from '../../../view-basis';
import { SVColumn } from '../../../../interface/component/sv.interface';
import { HospitalService } from '../../../../service/hospital.service';
import { CommonService } from '../../../../service/common.service';
import { BasisHospitalEditComponent } from '../edit/edit.component';

@Component({
  selector: 'app-basis-hospital-view',
  templateUrl: './view.component.html',
  styleUrls: ['../view.less'],
})
export class BasisHospitalViewComponent extends ViewBasis implements OnInit {
  record: any = {};
  i: any;
  basicColumns: SVColumn[] = [
    { title: '医院名称', index: 'name' },
    { title: '医院等级', index: 'level_name' },
    { title: '医院性质', index: 'property_name' },
    { title: '医院级别', index: 'reg_province_name' },
    { title: '医院地位', index: 'type_name' },
    { title: '省市县', index: 'region', render: 'region' },
    { title: '电话', index: 'phone' },
    { title: '地址', index: 'address' },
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
    private _commonService: CommonService,
    private _hospital: HospitalService,
    private _injector: Injector,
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
    this.modal.create(BasisHospitalEditComponent, {record: this.record}, {size:'md'}).subscribe((bool) => {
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
    this._commonService.onPage(`/hospital/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.prev) {
        this.i = null;
        this.record.id = res.data.prev;
        this.initHttpRequest();
      }
    });
  }

  /** 下一条 */
  next(): void {
    this._commonService.onPage(`/hospital/get_pn/${this.record.id}`, this.routeQureyParams).subscribe((res) => {
      if (res.data.next) {
        this.i = null;
        this.record.id = res.data.next;
        this.initHttpRequest();
      }
    });
  }

  /** 页面初始化数据请求 */
  async initHttpRequest(): Promise<any> {
    this.updatedUrlParams(`/basis/hospital/${this.record.id}`);
    // 查看
    this.i = await this._hospital.view(this.record.id)
    .toPromise()
    .then(res => res.data).catch(error => console.error(error));
  }
}
