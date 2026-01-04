import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface YjsmxbMockData extends BaseMock {

}
class YjsmxbMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 流程步骤
                "process_step|+1": [
                    "已完成",
                    "片区经理审批",
                ],
                // 结算日期
                "settle_date|+1": Mock.Random.date('yyy-MM-dd'),
                // 部门名称
                "department|+1": [
                    "浙江办事处",
                    "江苏办事处",
                    "湖南骨科线",
                ],
                // 发货单号
                "send_goods_code|+1": [
                    "0000301778",
                    "0000301552",
                    "0000293959",
                ],
                // 发货部门
                "shipping_department|+1": [
                    '浙江办事处',
                    '湖南办事处',
                    '陕西',
                ],
                // 手写单号
                "handwritten_code|+1": [
                    "362330",
                    "362090",
                    "353676",
                ],
                // 发货日期
                "delivery_date|+1": Mock.Random.date('yyy-MM-dd'),
                // 区域经理
                "regional_manager|+1": [
                    '俞瑶环',
                    '曹御',
                    '位晓东',
                ],
                // 配送公司
                "distribution_company|+1": [
                    '国药控股浙江有限公司',
                    '江苏天丞药业有限公司',
                    '温州新特医药有限公司',
                ],
                // 省份
                "province|+1": Mock.mock('@province'),
                // 业务员
                "salesman|+1": [
                    '蒋冬飞',
                    '朱育明',
                    '黄兴国',
                ],
                // 推广人
                "popularizing_person|+1": [
                    '蒋冬飞',
                    '朱育明',
                    '黄兴国',
                ],
                // 结算级别
                "settlement_level|+1": [
                    1,
                ],
                // 结算类型
                "settlement_type|+1": [
                    '正常结算',
                ],
                // 品名
                "goods_name|+1": [
                    '藤黄健骨片',
                    '小儿四维葡钙颗粒',
                    '小儿复方四维亚铁散',
                ],
                // 规格
                "rule|+1": [
                    '0.5g×12片/板×4板/盒×300盒/件',
                    '10g/袋×10袋/盒×180盒/件',
                    '10克/袋×15袋/盒×120盒/件',
                ],
                // 批号
                "batch_number|+1": [
                    '180313',
                    '180401',
                    '171115',
                ],
                // 发货数量
                "goods_number|+1": [
                    3000,
                    900,
                    4800,
                ],
                // 销售单价
                "sales_price|+1": [
                    46.68,
                    14.55,
                    20.16,
                ],
                // 销售金额
                "sales_amount|+1": [
                    140040,
                    13095,
                    96768,
                ],
                // 参考价
                "reference_price|+1": [
                    9,
                    3.5,
                    5.8,
                ],
                // 参考价金额
                "reference_price_amount|+1": [
                    27000,
                    3150,
                    27840,
                ],
                // 结算价
                "settlement_price|+1": [
                    9,
                    3.5,
                    5.8,
                ],
                // 扣除分值
                "deduction_score|+1": [
                    113040,
                    9945,
                    68928,
                ],
                // 折扣
                "discount|+1": [
                    0.84,
                    0.8259,
                    0.83,
                ],
                // 费用形式
                "cost_form|+1": [
                    '自行提供票据',
                    '其他',
                ],
                // 结算数量
                "settlement_quantity|+1": [
                    3000,
                    900,
                    4800,
                ],
                // 结算金额
                "settlement_amount|+1": [
                    94953.6,
                    8353.8,
                    56924.19,
                ],
                // 分配金额
                "allotment_amount|+1": [
                    94900,
                    53.6,
                    8300,
                ],
                // 付款ID
                "payment_id|+1": [
                    1,
                    4096,
                    18,
                ],
                // 收款人
                "payee|+1": [
                    '蒋冬飞',
                    '朱育明',
                    '喻文娟',
                ],
                // 付款日期
                "payment_date|+1": Mock.Random.date('yyy-MM-dd'),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let yjsmxb = new YjsmxbMock();
export const yjsmxbRequest = {
    // 获取数据
    'GET /report/yjsmxb': (req: MockRequest) => { 
        // debugger;
        return yjsmxb.list(req.queryString);
    },
    // 添加数据列表
    'POST /report/yjsmxb/add': (req: MockRequest) => {
        console.log(req);
    },
    // 查看
    'GEt /report/yjsmxb/:id': (req: MockRequest) => {
        return yjsmxb.view(req.params.id);
    },
    // 保存数据
    'POST /report/yjsmxb/:id': (req: MockRequest) => {
        yjsmxb.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /report/yjsmxb': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            yjsmxb.remove(req.queryString.id);
        }
    },
};