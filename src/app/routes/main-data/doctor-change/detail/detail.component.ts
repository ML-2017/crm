import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef } from 'ng-zorro-antd';
import { BaseForm } from '../../../base-form';
import { MainDataService } from '../../../../service/main-data.service';

@Component({
  selector: 'app-main-data-doctor-change-detail',
  templateUrl: './detail.component.html',
})
export class MainDataDoctorChangetDetailComponent extends BaseForm implements OnInit {
  record: any = {};
  i: any;

  // 基础信息
  basicColumns = [
    { title: '申请人', index: 'creator.name', render: 'creator' },
    { title: '申请时间', index: 'updated_at' },
    { title: '申请类型', index: 'type_name' },
  ];

  // 医院信息
  bodyColumns = [];

  constructor(
    private _injector: Injector,
    private modal: NzModalRef,
    public mainDataService: MainDataService,
  ) {
    super(_injector);
  }

  ngOnInit(): void {
    if (this.record.id > 0) {
      this.mainDataService.getDoctorChangeDetail(this.record.id).subscribe((res) => {
        const data = res.data;
        if (res.code === 0) {
          this.i  = data;
          this.bodyColumns = [];
          Object.keys(data.data_format).forEach((k) => {
            if (data.type == 1) {
              this.bodyColumns.push({
                title: data.data_format[k],
                index: k,
                color: data.new_info[k] === data.old_info[k] ? null : 'text-red',
              });
            } else {
              this.bodyColumns.push({
                title: data.data_format[k],
                index: k,
              });
            }
          });
        }
      });
    }
  }

  submitForm(): void {
    this.mainDataService.batchDoctorAgreeCheck([this.record.id]).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  reject(): void {
    this.mainDataService.batchDoctorRejectCheck([this.record.id]).subscribe((res) => {
      if (res.code === 0) {
        this.modal.close(true);
      }
    });
  }

  close() {
    this.modal.destroy();
  }
}
