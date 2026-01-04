import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface ReportZjyebMockData extends BaseMock {

}
class ReportZjyebMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // 客户编码
                "id|50-150": 100,
                // 客户简称
                "customer|+1": [
                    '湖南九芝堂医药有限公司',
                    '丰沃达医药物流(湖南)有限公司',
                    '湖南南方医药有限公司',
                    '永州恒康医药集团有限公司',
                ],
                // 业务员
                "salesman|+1": [
                    '王志明',
                    '谢子龙',
                    '谭惠',
                    '言雨燕',
                ],
                // 发货应收 -> 期初余额
                "sg_beginning|+1": [
                    0,
                    2132,
                    54,
                    -683,
                ],
                // 发货应收 -> 本期应收
                "sg_receivable|+1": [
                    0,
                    212,
                    54,
                    -54,
                ],
                // 发货应收 -> 本期收回
                "sg_back|+1": [
                    0,
                    2132,
                    54,
                    -4566,
                ],
                // 发货应收 -> 期末余额
                "sg_terminal|+1": [
                    0,
                    6462,
                    54,
                    -63,
                ],
                // 信用余额 -> 订单占用
                "credit_order|+1": [
                    0,
                    45466,
                    54,
                    -63,
                ],
                // 信用余额 -> 发货占用
                "credit_sendGoods|+1": [
                    0,
                    45633,
                    4553,
                    -45631,
                ],
                // 信用余额 -> 可用借支
                "credit_borrow|+1": [
                    0,
                    45454,
                    45,
                    -654583,
                ],
                // 信用余额 -> 信用余额
                "credit_remaining|+1": [
                    0,
                    4564,
                    54,
                    -357,
                ],
                // 保证金 -> 期初
                "bail_beginning|+1": [
                    455,
                    21432,
                    4566,
                    -644,
                ],
                // 保证金 -> 借方
                "bail_debit|+1": [
                    0,
                    354,
                    544,
                    -455,
                ],
                // 保证金 -> 贷方
                "bail_creditor |+1": [
                    45,
                    132,
                    554,
                    -6483,
                ],
                // 保证金 -> 期末
                "bail_terminal|+1": [
                    0,
                    455,
                    544,
                    -6583,
                ],
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let reportZjyeb = new ReportZjyebMock();
export const ReportZjyebRequest = {
    // 获取数据
    'GET /recognition/reportZjyeb': (req: MockRequest) => { 
        return reportZjyeb.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/reportZjyeb/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/reportZjyeb/:id': (req: MockRequest) => {
        return reportZjyeb.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/reportZjyeb/:id': (req: MockRequest) => {
        reportZjyeb.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/reportZjyeb': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            reportZjyeb.remove(req.queryString.id);
        }
    },
};