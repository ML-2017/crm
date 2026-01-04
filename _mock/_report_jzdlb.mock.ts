import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface ReportJzdlbMockData extends BaseMock {

}
class ReportJzdlbMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                // ID
                "id|50-150": 100,
                // 借支单号
                "borrow_number|+1": [
                    '0000003014',
                    '0000003015',
                    '0000003016',
                    '0000003017',
                ],
                // 单据日期
                "bill_date|+1": Mock.Random.date(),
                // 计划还款日期
                "repayment_date|+1": Mock.Random.date(),
                // 客户简称
                "customer_name|+1": [
                    '国药控股湖南德源医药有限公司',
                    '新龙药业集团有限公司',
                    '河北爱普医药药材有限公司',
                    '长沙双鹤医药有限责任公司',
                ],
                // 销售部门
                "sell|+1": [
                    '第三终端事业部',
                ],
                // 业务员
                "salesman|+1": [
                    '贺子龙',
                    '杨应雄',
                    '侯辉东	',
                    '刘丰华',
                ],
                // 区域经理
                "regional_manager|+1": [
                    '李定华',
                    '柳长勇',
                ],
                // 借支类别
                "borrow_type|+1": [
                    '客户信用额度',
                    '部门担保借支',
                ],
                // 借支金额
                "borrow_price|+1": [
                    448.80,
                    15650,
                    39,
                    8399,
                ],
                // 未核销金额
                "no_verification_price|+1": [
                    0,
                ],
                // 累计还款金额
                "total_repayment_price|+1": [
                    448.80,
                    15650,
                    39,
                    8399,
                ],
                // 发货申请号
                "shipping_request_number|+1": [
                    '49681',
                    '52102',
                    '53744',
                    '54576',
                ],
                // 备注
                "remark|+1": [
                    '暂无备注',
                ],
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let reportJzdlb = new ReportJzdlbMock();
export const ReportJzdlbRequest = {
    // 获取数据
    'GET /recognition/reportJzdlb': (req: MockRequest) => { 
        return reportJzdlb.list(req.queryString);
    },
    // 添加数据列表
    'POST /recognition/reportJzdlb/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /recognition/reportJzdlb/:id': (req: MockRequest) => {
        return reportJzdlb.view(req.params.id);
    },
    // 保存数据
    'POST /recognition/reportJzdlb/:id': (req: MockRequest) => {
        reportJzdlb.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /recognition/reportJzdlb': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            reportJzdlb.remove(req.queryString.id);
        }
    },
};