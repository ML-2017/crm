import { BaseModel } from '../base.model';
import { SFSchemaEnumType } from '@delon/form';

export class PermissionModel extends BaseModel {
    /** 穿梭框数据 */
    transferList: SFSchemaEnumType[] = [];

    constructor(data: any) {
        super(data);
    }

    /**
     * 转换穿梭框数据
     * @param {array}
     */
    transfer(items): void {
        let arr: SFSchemaEnumType[] = [];
        items.forEach((item) =>{
            arr.push({ title: item.display_name, value: item.id, disabled: false, checked: false });
        });
        this.transferList = arr;
    }

    executeFun() {
        this.transfer(this.data);
    }
}