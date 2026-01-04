import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { chunk, isEmpty , remove, find, cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface SaleReqDetailMockData extends BaseMock {

}
class SaleReqDetailMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 厂家
                "factory|+1": [
                    'FS',
                    'SH',
                ],
                // 审批状态
                "approve_status|+1": [
                    'ERP已接收并审核通过',
                    'ERP已接收审批中'
                ],
                // 开单日期
                "billing_date|+1": Mock.Random.date(),
                // 发货日期
                "send_goods_date|+1": Mock.Random.date(),
                // 部门名称
                "department|+1": [
                    'KA事业部'
                ],
                // 制单人
                "single_person|+1": [
                    '王忠涛',
                    '陶再伟',
                    '韩冠杰',
                ],
                // 审核人
                "auditor|+1": [
                    '李安',
                ],
                // 客户名称
                "customer|+1": [
                    '郑健',
                    '段增秋',
                    '臧勇',
                ],
                // 省
                "province|+1": [
                    '辽宁省',
                    '河南省',
                    '山东省',
                ],
                // 市
                "city|+1": [
                    '大连市',
                    '周口市',
                    '潍坊市',
                ],
                // 配送公司
                "dispatch_company|+1": [
                    '大连正大御旋堂医药连锁有限公司',
                    '河南同和堂医药有限公司',
                    '诸城海王医药有限公司',
                ],
                // 货品名称
                "goods_name|+1": [
                    '头孢克肟片',
                    '血塞通分散片',
                    '小儿氨酚黄那敏颗粒',
                ],
                // 规格
                "rlue|+1": [
                    '0.1g×10片/板×1板/盒×300盒/件',
                    '50mg×10片/板×4板/盒×300盒/件',
                    '10g/袋×18袋/盒×100盒/件',
                ],
                // 单位
                "unit|+1": [
                    '盒',
                ],
                // 单价
                "unit_price|+1": [
                    7,
                    17.8,
                    13,
                ],
                // 数量
                "quantity|+1": [
                    600,
                    400,
                    200,
                ],
                // 批号小号
                "batch_num|+1": [
                    '160801',
                    '160901-185/160901-045',
                    '160701-141',
                ],
                // 件数
                "number_packages|+1": [
                    2,
                    1,
                    3,
                ],
                // 金额
                "price|+1": [
                    4200,
                    7120,
                    1368,
                ],
                // 结算类
                "settle_type|+1": [
                    true,
                    false,
                ],
                // 付款方式
                "payment_type|+1": [
                    '电汇',
                    '借支',
                    '授信',
                ],
                // 折扣
                "discount|+1": [
                    0,
                ],
                // 是否退货
                "is_goods_rejected|+1": [
                    true,
                    false,
                ],
                // 结算价
                "settle_price|+1": [
                    7,
                    17.8,
                    13,
                ],
                // 换算率
                "rate_conversion|+1": [
                    300,
                    100,
                    120,
                ],
                // 浮动
                "float|+1": [
                    3.15,
                    9,
                    7.05,
                ],
                // 浮动分值
                "float_value|+1": [
                    2106,
                    3600,
                    1410,
                ],
                // 分值
                "value|+1": [
                    2880,
                    3600,
                    1410,
                ],
                // 创建时间
                "createAt|+1": Mock.Random.date(),
                // 更新时间
                "updateAt|+1": Mock.Random.date(),
              }
            ]
        })).array;
        this._originData = cloneDeep(this._allData);
    }
}

let saleReqDetail = new SaleReqDetailMock();
export const SaleReqDetailRequest = {
    // 获取数据
    'GET /report/sale_req_detail': (req: MockRequest) => { 
        // debugger;
        return saleReqDetail.list(req.queryString);
    },
    // 添加数据列表
    'POST /report/sale_req_detail/add': (req: MockRequest) => {
        console.log(saleReqDetail);
    },
    // 查看
    'GEt /report/sale_req_detail/:id': (req: MockRequest) => {
        return saleReqDetail.view(req.params.id);
    },
    // 保存数据
    'POST /report/sale_req_detail/:id': (req: MockRequest) => {
        saleReqDetail.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /report/sale_req_detail': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            saleReqDetail.remove(req.queryString.id);
        }
    },
};