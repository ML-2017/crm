import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface HonorcheckItemMockData extends BaseMock {

}
class HonorcheckItemMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // ID
                "id|50-150": 100,
                // 客户编码
                "customer_code|+1": [
                    '30600548',
                    '295894668',
                    '299919192',
                    '267595187',
                ],
                // 客户简称
                "customer_name|+1": [
                    '江西和力药业有限公司',
                    '广东大翔药业有限公司',
                    '江西元瑞医药有限公司',
                    '台州瑞人堂药业有限公司',
                ],
                // 到款金额
                "incoming_price|+1": [
                    100000,
                    500000,
                    33541,
                    50374.94,
                ],
                // 累计确认金额
                "total_price|+1": [
                    100000,
                    500000,
                    33541,
                    50374.94,
                ],
                // 待确认金额
                "stay_price|+1": [
                    0,
                ],
                // 确认金额
                "confirm_price|+1": [
                    100000,
                    500000,
                    33541,
                    50374.94,
                ],
                // 核销金额
                "verification_price|+1": [
                    0,
                ],
                // 业务员编码
                "cpersoncode_code|+1": [
                    '90208528',
                    '902010024',
                    '90232004',
                    '902130011',
                ],
                // 业务员名称
                "cpersoncode_name|+1": [
                    '王建文',
                    '邱恩晓',
                    '于艳阳',
                    '张广云',
                ],
                // 区域经理
                "regional_manager|+1": [
                    {text: "向昭", id: "Y6"},
                    {text: "曾彩珍", id: "!0 "},
                    {text: "龙军", id: "oj"},
                    {text: "韩冠杰", id: "hg"},
                ],
                // 部门编码
                "department_code|+1": [
                    '145',
                    '125',
                    '155',
                    '116',
                ],
                // 部门名称
                "department_name|+1": [
                    '总代事业部',
                    '广东办事处',
                    'KA事业部',
                    '金蓓贝事业部',
                ],
                // 款项类型
                "money_type|+1": [
                    '还借支',
                    '货款',
                ],
                // 还借支类别
                "loan_category|+1": [
                    '客户信用额度',
                    '部门担保借支',
                ],
                // 确认人
                "confirmer|+1": [
                    '向昭',
                    '曾彩珍',
                    '李德宏',
                    '韩冠杰',
                ],
                // 确认日期
                "confirm_date|+1": Mock.Random.date(),
                // 审核人
                "auditor|+1": [
                    '向昭',
                    '曾彩珍',
                    '李德宏',
                    '韩冠杰',
                ],
                // 审核日期
                "audit_date|+1": Mock.Random.date(),
                // 交易日期
                "trade_date|+1": Mock.Random.date(),
                // 行标记
                "row_marking|+1": [
                    '286058211',
                    '285732597',
                    '278114851',
                    '27387745',
                ],
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let honorcheckItem = new HonorcheckItemMock();
export const HonorcheckItemRequest = {
    // 获取数据
    'GET /recognition/honorcheckItem': (req: MockRequest) => { 
        return honorcheckItem.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/honorcheckItem/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/honorcheckItem/:id': (req: MockRequest) => {
        return honorcheckItem.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/honorcheckItem/:id': (req: MockRequest) => {
        honorcheckItem.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/honorcheckItem': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            honorcheckItem.remove(req.queryString.id);
        }
    },
};