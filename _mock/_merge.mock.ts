import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface MergeMockData extends BaseMock {

}
class MergeMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 类型
                "type|+1": [
                    '报销',
                    '取整',
                ],
                // 收款人姓名
                "name|+1": [
                    '周娟',
                    '张珍宜',
                    '王利红',
                    '曹彩禄',
                ],
                // 开户行
                "bank|+1": [
                    "安徽省利辛农村商业银行文州支行",
                    "工商银行河南省郑州南阳路支行",
                    "中国银行服务有限公司上海市南京西路第三支行",
                    "中国农业银行：浙江省台州市开发区支行",
                ],
                // 银行账号
                "bank_account|+1": [
                    "6217788378401034329",
                    "6222081702002321450",
                    "433876330872",
                    "441676331534",
                ],
                // 付款金额
                "payment_amount|+1": [
                    35,
                    56100,
                    192200,
                    302900,
                ],
                // 创建人
                "founder|+1": [
                    '黄兴国',
                    '马伟良',
                    '刘德翠',
                    '张志勇',
                ],
                // 付款
                "payment|+1": [
                    '黄兴国',
                    '马伟良',
                    '刘德翠',
                    '张志勇',
                ],
                // 付款日期
                "payment_date|+1": Mock.Random.date(),
                // 结算单
                "settlement|+1": [
                    [4097, 2344,1334],
                    [4495, 4854,4594],
                    [4877, 4646,4646],
                ],
                // 会计审核
                "accounting_audi|+1": [
                    [
                        {name: '马佳杨', date: Mock.Random.date()},
                        {name: '马佳杨', date: Mock.Random.date()},
                        {name: '马佳杨', date: Mock.Random.date()},
                    ],
                    [
                        {name: '彭利', date: Mock.Random.date()},
                        {name: '彭利', date: Mock.Random.date()},
                        {name: '彭利', date: Mock.Random.date()},
                    ],
                    [
                        {name: '马佳杨', date: Mock.Random.date()},
                        {name: '马佳杨', date: Mock.Random.date()},
                        {name: '马佳杨', date: Mock.Random.date()},
                    ],
                ],
                // 排款日期
                "pk_date|+1": Mock.Random.date(),
                "createAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let merge = new MergeMock();
export const MergeRequest = {
    // 获取数据
    'GET /settlement/merge': (req: MockRequest) => { 
        // debugger;
        return merge.list(req.queryString);
    },
    // 添加数据列表
    'POST /settlement/merge/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /settlement/merge/:id': (req: MockRequest) => {
        return merge.view(req.params.id);
    },
    // 保存数据
    'POST /settlement/merge/:id': (req: MockRequest) => {
        merge.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /settlement/merge': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            merge.remove(req.queryString.id);
        }
    },
};