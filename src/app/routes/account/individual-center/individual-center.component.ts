import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SettingsService } from '@delon/theme';
import { UploadFile } from 'ng-zorro-antd';
import { Router } from '@angular/router';
import { NzModalService } from 'ng-zorro-antd';
import { UserService } from '../../../service/user.service';
import store from 'store';
import { first } from 'lodash';
import { Subscription } from 'rxjs';
import { selectModal } from '../../../shared/widgets/widgets.interface';
import { DataSendService } from '../../../service/data-send.service';

@Component({
  selector: 'app-account-individual-center',
  templateUrl: './individual-center.component.html',
  styleUrls: ['./individual-center.less'],
  host: {
    '[class.individual-center]': 'true',
  },
})
export class AccountIndividualCenterComponent implements OnInit, OnDestroy {
  /** 用户数据 */
  userData: any;
  /** 时间 */
  t: number = 5;
  /** 计时器 */
  time: any;
  /** 修改密码表单组 */
  passwordValidateForm: FormGroup;
  /** 上传文件列表 */
  fileList: UploadFile[] = [];
  /** 上传文件类型限制 */
  fileType: string = 'image/png,image/jpeg';
  /** 文员数据 */
  clerkData: any[] = [];
  /** 文员订阅 */
  $clerkUnsubscribe: Subscription[] = [];

  @ViewChild('msg', { static: true }) msg: string;

  clerkConfig: selectModal = {
    url: '/user/list?role_ids=6',
    modalSize: 680,
    columns: [
      {
        type: 'radio',
        title: '账号',
        index: 'id',
      },
      {
        title: '姓名',
        index: 'name',
      },
      {
        title: '所属部门',
        index: 'dept_name',
      }
    ]
  };

  constructor(
    public settingService: SettingsService,
    private _router: Router,
    private _fb: FormBuilder,
    public dataSendService: DataSendService,
    private _modalService: NzModalService,
    private _userService: UserService) {
      // 修改密码表单
      this.passwordValidateForm = this._fb.group({
        old_password: ['', [Validators.required] ],
        password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)] ],
        password_confirmation : ['', [this.confirmValidator] ],
      });
    }

  ngOnInit(): void {
    this.$clerkUnsubscribe['clerk'] = this.getUserData();
    // 切换帐号事件
    this.dataSendService.listen.subscribe((event) => {
      if (event.event === 'changeuser') {
        this.getUserData();
      }
    });
  }

  ngOnDestroy(): void {
    this.$clerkUnsubscribe.forEach((val) => {
      val.unsubscribe();
    });
  }

  /**
   * 获取当前用户数据
   * @param {Function} callback 查询成功回调
   */
  getUserData(callback?: Function): Subscription {
    return this._userService.getUser(this.settingService.user.id).subscribe((res) => {
      if (res.code === 0) {
        this.userData = res.data;
        if (typeof callback === 'function') callback(res.data);
      }
    });
  }

  /**
   * 验证两次密码是否一致
   */
  confirmValidator = (control: FormControl): { [ s: string ]: boolean } => {
    if (!control.value) {
      return { required: true };
    } else if (control.value !== this.passwordValidateForm.controls.password.value) {
      return { password_confirmation: true, error: true };
    }
  }

  /**
   * 单独刷新表单字段状态
   */
  validateConfirmPassword(): void {
    this.passwordValidateForm.controls.password_confirmation.updateValueAndValidity();
  }

  /**
   * 刷新表单状态
   * @param {FormGroup} controls
   */
  updateStatus(from: FormGroup) {
    for (const key in from.controls) {
      if (key) {
        this.passwordValidateForm.controls[ key ].markAsPristine();
        this.passwordValidateForm.controls[ key ].updateValueAndValidity();
      }
    }
  }
  /**
   * 提交表单 修改密码
   */
  submitPassword(value): void {
    this.updateStatus(this.passwordValidateForm);
    this._userService.revisePassword(value).subscribe((res) => {
      if (res.code === 0) {
        store.clearAll();
        this._modalService.success({
          nzContent: this.msg,
          nzBodyStyle: {padding: '24px'},
          nzOnOk: () => {
            this._router.navigateByUrl('/passport/login');
            clearInterval(this.time);
          },
        });
        this.time = setInterval(() => {
          this.t--;
          if (this.t <= 0) {
            this._router.navigateByUrl('/passport/login');
            clearInterval(this.time);
          }
        }, 1000);
      }
    });
  }

  resetPasswordForm(e: MouseEvent): void {
    e.preventDefault();
    this.passwordValidateForm.reset();
    this.updateStatus(this.passwordValidateForm);
  }

  /** ============================  上传文件  ============================= */
  /** 上传文件之前回调 */
  beforeUpload = (file: UploadFile): boolean => {
    this.fileList[0] = file;
    return false;
  }

  /**
   * 上传头像
   */
  handleUpload(): void {
    const formData = new FormData();
    this.fileList.forEach((file: any) => {
      formData.append('avatar', file);
    });
    this._userService.upLoadAvatar(formData).subscribe((res) => {
      if (res.code === 0) {
        this.dataSendService.sendUserData(
          this.settingService.user && `${this.settingService.user.avatar_full_path}?=${Math.random()}` || null
        );
      }
    });
  }
  /** ============================== 文员绑定 ===================================== */
  /**
   * 选择文员后回调
   * @param {any[]} items
   */
  clerkChange(items: any[]): void {
    this.clerkData = items;
  }

  /** 绑定文员 */
  bindClerk(): void {
    const param = {
      assistant_id: first(this.clerkData) && first(this.clerkData).id,
      user_id: this.settingService.user && this.settingService.user.id,
    };
    this.$clerkUnsubscribe['bindClerk'] = this._userService.bindClerkNew({ ...param, un_bind: 0 }).subscribe((res) => {
      if (res.code === 0) {
        this.$clerkUnsubscribe['clerk'] = this.getUserData((data) => {
          this.dataSendService.notify('bindClerk', data);
        });
      }
    });
  }

  /** 解绑文员 */
  unboundClerk(id): void {
    this._userService.bindClerkNew({assistant_id: id, user_id: this.settingService.user && this.settingService.user.id, un_bind: 1}).subscribe((res) => {
      if (res.code === 0) {
        this.getUserData();
        this.dataSendService.notify('unboundClerk');
      }
    });
  }
}
