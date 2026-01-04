import { BaseModel } from '../base.model';
import { deepGet } from '../../utils/utils-function';
import { format } from 'date-fns';
import store from 'store';
import { groupBy } from 'lodash';

interface printList {
    hbj: string,             // 行标记
    ckxtypename: string,     // 款项类型
    cstcode: string,         // 区域经理编码
    cstname: string,         // 区域经理
    cpersonname: string,     // 业务经办人
    ccusname: string,        // 单位名称
    region: string,          // 区域
    hk_date: string,         // 汇款日期
    bank: string,            // 汇入行
    amount: string,          // 汇入金额
    hk_user: string,         // 汇款人(或单位)
    cdepname: string,        // 部门
    memo: string,            // 备注
    sale_request_id: number, // 销售申请单
}

export class TransferKhdkPrintModel extends BaseModel {
    public printListData: printList[] = [];
    public created_at: string = null;  // 通知日期
    public creator: any = {};  // 区域经理

    constructor(data?: any) {
        super(data);
        this.load();
    }

    /**
     * 转换打印数据
     * @param {any[]} data 需要转换的数据
     */
    transformPrintData(data): printList[] {
        let relust: printList[] = [];
        if(Array.isArray(data)) {
            data.forEach((item) => {
                relust.push({
                    hbj: item.hbj,                                           // 行标记
                    ckxtypename: item.ckxtype_name,                          // 款项类型
                    cstcode: item.cstcode,                                   // 区域经理编码
                    cstname: item.cstname,                                   // 区域经理
                    cpersonname: item.cpersonname,                           // 业务经办人
                    ccusname: item.cus_name,                                 // 单位名称
                    region: item.cpersondept,                                // 区域
                    hk_date: item.jy_date,                                   // 汇款日期
                    bank: deepGet(item, 'payment.bank'),                     // 汇入行
                    amount: item.iqrmoney,                                   // 汇入金额
                    hk_user: item.cus_name,                                  // 汇款人(或单位)
                    cdepname: item.cdepname,                                 // 部门
                    memo: item.memo,                                         // 备注
                    sale_request_id: deepGet(item, 'jzd.sale_request_id'),  // 销售申请单
                });
            });
            
        }
        this.printListData = relust;
        return relust;
    }

    /** 
     * 根据区域经理分组
     * @param {string[]} fields 根据分组的字段
     * @param {any[]} data 需要分组数据
     */
    groupData(fields: string[], data: any[]): printList[] {
        let relust: printList[] = [];
        if(Array.isArray(data)) {
            relust = groupBy(this.transformPrintData(data), (o) => {
                return fields.map(m => (o[m]));
            });
        } else {
            console.error('需为数组：transfer-khdk.model.ts');
        }
        return relust;
    }

    /** 重写加载 */
    load() {
        this.created_at = format(new Date(), 'YYYY-MM-DD HH:MM');
        this.creator = {id: store.get('user').id, name: store.get('user').name};
        this.transformPrintData(this.data);
    }
}