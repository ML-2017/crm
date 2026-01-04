import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, NzMessageService } from 'ng-zorro-antd';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { SFSchemaEnum } from '@delon/form';
import { BaseForm } from '../../../base-form';
import { ConferenceService } from '../../../../service/conference.service';
import { filterObjEmpty } from '../../../../utils/utils-function';
import {
  marketConfig,
  lecturerConfig
} from '../../../../selects/index.select';
import { selectModal } from '../../../../shared/widgets/widgets.interface';
import { format } from 'date-fns';
@Component({
  selector: 'app-basis-conference-edit',
  templateUrl: './summarize.component.html',
})
export class BasisSummarizeComponent extends BaseForm implements OnInit {
  record: any = {};
  meetingData: any = {};
  i: any;
  isEdit: Boolean;
  loadingBtn = false;
  validateForm: FormGroup;
  /** 授课人 */
  customer: any;
  /** 授课人选择 */
  marketConfig: selectModal = marketConfig({
    params: {},
    attr: 'customer',
  });
  lecturerConfig: selectModal = lecturerConfig({
    params: {},
  });
  previewImage: string | undefined = '';
  previewVisible = false;
  signFileList = [];
  siteFileList = [];
  pptFileList = [];
  panoramaFileList = [];
  /** 上传文件类型限制 */
  fileType: string = 'image/png,image/jpeg';
  /** 是否处方产品选项 */
  prepareOptions: SFSchemaEnum[] = [
    { label: '是', value: 0 },
    { label: '否', value: 1 },
  ];

  constructor(
    private modal: NzModalRef,
    private _conferenceService: ConferenceService,
    private _injector: Injector,
    private fb: FormBuilder,
    private msg: NzMessageService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      accounting_month: [null, [Validators.required]], // 核算月份
      actual_participants: [null, [Validators.required]], // 实际参会人数
      actual_cost: [null, [Validators.required]],// 实际会议费用
      actual_specialist_cost: [null, [Validators.required]], // 实际专家费用
      meeting_effect: [null, [Validators.required]], // 会议效果
      doctor_feedback: [null, [Validators.required]], // 代理商反馈 代理商
      agent_feedback: [null, [Validators.required]], // 医生反馈
      solution: [null, [Validators.required]], // 解决方法
      summarize_experience: [null, [Validators.required]], // 经验总结
      lecturer_id: [null, [Validators.required]], // 授课人
      material_usage: [null, [Validators.required]], // 物料使用情况
      follow_up_plan: [null, [Validators.required]], // 后续计划
      attach_sign_uuids: [null, [Validators.required]], // 签到表
      attach_site_uuids: [null, [Validators.required]], // 现场照片
      attach_ppt_uuids: [null, [Validators.required]], // ppt
      attach_panorama_uuids: [null, [Validators.required]], // 全景
    });
  }

  ngOnInit(): void {
    if (this.isEdit) {
      this._conferenceService.view(this.record.id).subscribe(res => {
        if (res.code === 0) {
          res.data.meeting_summary.lecturer_id = res.data.meeting_summary.lecturer ? res.data.meeting_summary.lecturer.id : null
          this.customer = res.data.meeting_summary.lecturer
          res.data.meeting_summary.actual_cost = String(res.data.actual_cost);
          res.data.meeting_summary.actual_specialist_cost = String(res.data.actual_specialist_cost);
          res.data.meeting_summary.actual_participants = String(
            res.data.actual_participants,
          );
          res.data.meeting_summary.accounting_month = res.data.meeting_summary.accounting_month
          res.data.meeting_summary.sign_file.forEach(ele => {
            ele.url = ele.show_path;
            ele.response = {};
            ele.response.data = ele;
          });
          res.data.meeting_summary.site_files.forEach(ele => {
            ele.url = ele.show_path;
            ele.response = {};
            ele.response.data = ele;
          });
          res.data.meeting_summary.ppt_files.forEach(ele => {
            ele.url = ele.show_path;
            ele.response = {};
            ele.response.data = ele;
          });
          res.data.meeting_summary.panorama_files.forEach(ele => {
            ele.url = ele.show_path;
            ele.response = {};
            ele.response.data = ele;
          });
          this.signFileList = res.data.meeting_summary.sign_file;
          this.siteFileList = res.data.meeting_summary.site_files;
          this.pptFileList = res.data.meeting_summary.ppt_files;
          this.panoramaFileList = res.data.meeting_summary.panorama_files;
          if (this.record.type == 0) {
            res.data.meeting_summary.agent_feedback = '1';
            res.data.meeting_summary.follow_up_plan = '1';
          } else {
            res.data.meeting_summary.doctor_feedback = '1';
          }
          const data = res.data.meeting_summary;
          this.i = res.data.meeting_summary;
          this.validateForm.patchValue(data);
        }
      });
    } else {
      if (this.record.type == 0) {
        this.validateForm.patchValue({
          agent_feedback: '1',
          follow_up_plan: '1',
        });
      } else {
        this.validateForm.patchValue({
          doctor_feedback: '1',
        });
      }
      this.validateForm.patchValue({
        accounting_month: this.record.actual_begin_time,
        lecturer_id: this.record.lecturer ? this.record.lecturer.id : ''
      });
      this.customer = this.record.lecturer
    }
  }
  // 查看图片
  handlePreview = async file => {
    this.previewImage = file.response.data.show_path;
    this.previewVisible = true;
  };
  // 上传现场照片
  siteChange(item): void {
    let siteData = [];
    if (item.type === 'success') {
      item.fileList.forEach(ele => {
        siteData.push(ele.response.data.uuid);
      });
      this.validateForm.patchValue({
        attach_site_uuids: siteData,
      });
    }
  }
  // 上传签到表
  signChange(item): void {
    let siteData = [];
    if (item.type === 'success') {
      item.fileList.forEach(ele => {
        siteData.push(ele.response.data.uuid);
      });
      this.validateForm.patchValue({
        attach_sign_uuids: siteData,
      });
    }
  }
  // 上传ppt
  pptChange(item): void {
    let siteData = [];
    if (item.type === 'success') {
      item.fileList.forEach(ele => {
        siteData.push(ele.response.data.uuid);
      });
      this.validateForm.patchValue({
        attach_ppt_uuids: siteData,
      });
    }
  }
  // 上传现场照片
  panoramaChange(item): void {
    let siteData = [];
    if (item.type === 'success') {
      item.fileList.forEach(ele => {
        siteData.push(ele.response.data.uuid);
      });
      this.validateForm.patchValue({
        attach_panorama_uuids: siteData,
      });
    }
  }
  /**
   * 提交表单
   */
  submitForm(value: any) {
    let formData = value;
    formData.accounting_month = format(formData.accounting_month, 'YYYY-MM');
    formData.conferences_id = this.record.id;
    this.loadingBtn = true
    if (this.isEdit) {
      this._conferenceService
        .editSummary(this.meetingData.id, filterObjEmpty(formData))
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
          this.loadingBtn = false
        });
    } else {
      this._conferenceService
        .addSummary(filterObjEmpty(formData))
        .subscribe(res => {
          if (res.code === 0) {
            this.modal.close(true);
          }
          this.loadingBtn = false
        });
    }
  }

  close(e) {
    e.preventDefault();
    this.modal.destroy();
  }
}
