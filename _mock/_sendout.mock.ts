import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface SendoutMockData extends BaseMock {

}
class SendoutMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 销售申请单号
                "apply_num|+1": [
                    '388556',
                    '213132',
                    '234245',
                    
                ],
                // 经办人
                "operator|+1": [
                    "胡建山",
                    "李晓梅",
                    "张立功",
                ],
                // 开票日期
                "invoice_date|+1": Mock.Random.date(),
                // 发货单号
                "delivery_num|+1": [
                    "0000326190",
                    "0000324564",
                ],
                // 客户简称
                "customer_name|+1": [
                    "黑龙江省诚启医药有限责任公司",
                    "青海新隆医药有限责任公司",
                    "湖南津湘药业有限公司",
                ],
                // 业务员
                "salesman|+1": [
                    "刘颖",
                    "彭蓉",
                    "李晓梅",
                    "张立功",
                ],
                // 销售部门
                "marketing_department|+1": [
                    "辽宁办事处",
                ],
                // 是否随货同行
                "is_accompanied_goods|+1": [
                    true,
                    false,
                ],
                // 仓库名称
                "warehouse_name|+1": [
                    "新厂成品C库",
                ],
                // 存货编码
                "inventory_code|+1": [
                    '21135015',
                    '54130',
                    '653231',
                ],
                // 存货名称[货品ID]
                "inventory_name|+1": [
                    '蒙脱石散[184]',
                ],
                // 规格型号
                "rule|+1": [
                    '3g×10袋/盒×180盒/件',
                ],
                // 单位
                "unit|+1": [
                    '盒',
                ],
                // 数量
                "quantity|+1": [
                    360,
                ],
                // 报价
                "quote|+1": [
                    4.3,
                ],
                // 含税单价
                "including_tax|+1": [
                    4.3,
                ],
                // 无税金额
                "no_tax_price|+1": [
                    1334.48,
                ],
                // 税额
                "tax_amount|+1": [
                    213.52,
                ],
                // 价税合计
                "tax_total|+1": [
                    1548,
                ],
                // 折扣额
                "discount|+1": [
                    0,
                ],
                // 折后金额
                "discount_price|+1": [
                    1548,
                ],
                // 赠送数量
                "gifts_num|+1": [
                    0,
                ],
                // 批号
                "lot_num|+1": [
                    '-',
                ],
                // 小号
                "trumpet|+1": [
                    "刘进 2018-11-29 14:11:37",
                    "孙花魁 2018-11-29 14:14:39",
                    "向琴文 2018-11-29 14:09:56",
                    "蒋艳丽 2018-11-29 14:09:31",
                ],
                "updateAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let sendout = new SendoutMock();
export const sendoutRequest = {
    // 获取数据
    'GET /report/sendout': (req: MockRequest) => { 
        // debugger;
        return sendout.list(req.queryString);
    },
    // 添加数据列表
    'POST /report/sendout/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /report/sendout/:id': (req: MockRequest) => {
        return sendout.view(req.params.id);
    },
    // 保存数据
    'POST /report/sendout/:id': (req: MockRequest) => {
        sendout.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /report/sendout': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            sendout.remove(req.queryString.id);
        }
    },
};