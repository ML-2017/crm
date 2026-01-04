import { Pipe, PipeTransform } from '@angular/core';
import { PermissionService } from '../service/permission.service';
import { RoleService } from '../service/role.service';

/**
 * ACL JSON 字符串转换文本
 */
@Pipe({name: 'acl'})
export class AclPipe implements PipeTransform {
    /** 角色列表 */
    role: any[];
    /** 权限列表 */
    permission: any[];
    constructor(private _permission: PermissionService, private _role: RoleService) {
        this._permission.getPermissionOptions().subscribe((res) => {
            this.permission = res;
        });

        this._role.getRoleOptions().subscribe((res) => {
            this.role = res;
        });
    }

    filterRole(item): any {
        let arr: string = '',
         title: string = '角色';
        item.forEach((v, key) => {
            arr += `<li>${this.role.find(r => r.value === v).label}</li>`;
        });
        return arr.length > 0 ? `
            <div class="title">${title}</div>
            <ul class="role">${arr}</ul>` : '';
    }

    filterPermission(item): any {
        let arr: string = '',
            title: string = '权限';
        item.forEach((v) => {
            arr += `<li>${this.permission.find(r => r.value === v).label}</li>`;
        });
        return arr.length > 0 ? `
            <div class="title">${title}</div>
            <ul class="permission">${arr}</ul>` : '';
    }

    transform(item: string): any {
        if(!item) return;
        item = JSON.parse(item);
        return this.filterRole(item['role']) + this.filterPermission(item['permission']);
    }
}