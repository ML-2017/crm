import { Component, OnInit, Injector } from '@angular/core';
import { NzModalRef, TransferItem, NzMessageService } from 'ng-zorro-antd';
import { FormBuilder, FormGroup, ValidatorFn, AbstractControl, Validators } from '@angular/forms';
import { SliderMenuService } from '../../../../service/menu.service';
import { Menu } from '@delon/theme';
import { map } from 'rxjs/operators';
import { SFSchemaEnumType } from '@delon/form';
import { isEmpty, isString, first } from 'lodash';
import { UploadFile } from 'ng-zorro-antd';
import { RoleService } from '../../../../service/role.service';
import { PermissionService } from '../../../../service/permission.service';
import { TableBasis } from '../../../table-basis';

@Component({
  selector: 'app-mini-menu-list-edit',
  templateUrl: './edit.component.html',
})
export class MiniMenuListEditComponent extends TableBasis implements OnInit {
  record: any = {};
  i: any;
  /** FormData */
  formData: FormData = new FormData();
  /** 父级菜单options */
  parents: SFSchemaEnumType[] = [];
  /** 角色options */
  roles: SFSchemaEnumType[] = [];
  /** 权限点数据 */
  transferData: TransferItem[] = [];
  /** 图标最大上传数量 */
  limit: number = 1;
  /** 图标上传列表 */
  fileList: UploadFile[] = [];
  /** 图标上传限制类型 */
  fileType: string = 'image/png';
  /** 表单 */
  validateForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private nzmodal: NzModalRef,
    private _role: RoleService,
    private _injector: Injector,
    private msg: NzMessageService,
    private _permission: PermissionService,
    private _sideMenu: SliderMenuService,
  ) {
    super(_injector);
    this.validateForm = this.fb.group({
      parent_id: [null],
      text: [null, [Validators.required]],
      link: [null],
      img: [null],
      hide: [false],
      weight: [100],
      role: [null],
      app_id: [null],
      ability: [null],
    });
  }

  ngOnInit(): void {
    this._sideMenu.getMiniMenusOptions().subscribe((data) => {
      this.parents = data;
    });

    this._role.getRoleOptions().subscribe((data) => {
      this.roles = data;
    });

    const acl = this.record && this.record.data && this.record.data.acl;
    if (acl) {
      this._permission.transformTransferItem(isEmpty(acl.role) || isEmpty(acl.ability) ? [] : acl.ability).subscribe((data) => {
        this.transferData = data;
      });
    } else {
      this._permission.transformTransferItem([]).subscribe((data) => {
        this.transferData = data;
      });
    }

    if (this.record.id > 0) {
      this._sideMenu.miniView(this.record.id).pipe(
        map((res) => {
          res.data = Object.assign(res.data, { role: res.data.acl && res.data.acl.role });
          return res;
        })
      ).subscribe(res => {
        const data = res.data;
        this.i = this.splitAcl(data);
        this.validateForm.patchValue({
          parent_id: data.parent_id,
          text: data.text,
          link: data.link,
          hide: data.hide,
          img: data.o_img,
          weight: data.weight,
          app_id: data.app_id,
          role: data.role,
          abiliby: data.abiliby,
        });
        if (data.img) {
          this.fileList = [
            {
              uid: Math.random() * 100,
              name: res.data.img,
              status: 'done',
              url: res.data.img,
            } as any
          ]
        }
        if (this.i.parent_id) {
          this.validateForm.get('img').setValidators(Validators.required);
          this.validateForm.get('img').updateValueAndValidity();
        }
      });
    }
  }

  /** 图标控件上传前钩子 */
  beforeUpload = (file: UploadFile): boolean => {
    this.validateForm.patchValue({ img: file });
    if ((file.size / 1024) > 50) {
      this.msg.error('上传文件不能大于50KB');
      this.validateForm.patchValue({
        img: this.i.o_img
      });
    } else {
      this.fileList = [file];
    }
    return false;
  }

  get uploadListType(): string {
    if (this.record.id && first(this.fileList) && first(this.fileList).url) {
      return 'picture-card';
    } else {
      return 'text';
    }
  }

  splitAcl(item): Object {
    let obj: object = {};
    if (item && item.acl) {
      for (const i in item) {
        if (i === 'acl' && isString(item[i])) {
          item[i] = JSON.parse(item[i]);
          obj = Object.assign(obj, { role: item[i].role, ability: item[i].ability });
        } else {
          obj = Object.assign(obj, item);
        }
      }
      delete (item.acl);
    }
    return isEmpty(obj) ? item : obj;
  }

  submitForm(value: Menu): void {
    this.formData.append('parent_id', value.parent_id);
    this.formData.append('text', value.text);
    this.formData.append('link', value.link);
    this.formData.append('weight', value.weight);
    this.formData.append('app_id', value.app_id ? value.app_id : '');
    this.formData.append('hide', String(!!value.hide));
    this.formData.append('img', this.fileList.length ? value.img : '');
    this.formData.append('role', value.role);
    this.formData.append(
      'ability',
      this.transferData.filter(v => v.direction === 'right').map(m => m.value).join(',')
    )
    value.source = 'Mini';
    if (this.record.id > 0) {
      this._sideMenu.miniEdit(this.record.id, this.formData).subscribe(res => {
        this.nzmodal.close(value);
      });
    } else {
      this._sideMenu.miniAdd(this.formData).subscribe(res => {
        this.nzmodal.close(value);
      });
    }
  }

  close(): void {
    this.nzmodal.destroy(false);
  }
}
