import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface drugflowVerifyMockData extends BaseMock {

}
class DrugflowVerifyMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 审批
                "approve|+1": [
                    '已审批完成',
                    '第 2 步：片区经理审批'
                ],
                // 审批状态
                "approve_status|+1": [
                    0,
                    1,
                    2,
                ],
                // 附件
                "attachment|+1": [
                    '王国强.jpg',
                ],
                // 客户
                "customer|+1": [
                    '王启传',
                    '聂敏',
                    '刘虎',
                    '林国荣',
                ],
                // 产品名称
                "goods_name|+1": [
                    '益心酮分散片',
                    '益心酮分散片',
                    '金英胶囊',
                    '藤黄健骨片',
                ],
                // 规格
                "specification|+1": [
                    '0.25g×12片/板×3板/盒×400盒/件',
                    '0.5g/粒×12粒/板×2板/盒×400盒/件',
                    '50mg×18片/板×1板/盒×400盒/件',
                    "0.5g/粒×12粒/板×2板/盒×400盒/件",
                ],
                // 核实时间
                "verification_time|+1": Mock.Random.date('yyyy-MM-dd'),
                // 核实方式
                "verification_mode|+1": [
                    '商业公司核查',
                    '平台流向',
                ],
                // 需核实的终端
                "verification_terminal|+1": [
                    '真实',
                    '',
                ],
                // 对应发货单号
                "con_id|+1": [
                    '383067',
                    '365947',
                ],
                // 初步定论
                "preliminary_conclusion|+1": [
                    '真实',
                    '',
                ],
                // 零售价格
                "retail_price|+1": [
                    0,
                    26,
                    65,
                    88,
                ],
                // 产品批号及箱号
                "lot_no|+1": [
                    '181202',
                    '180602',
                ],
                // 备注
                "remark|+1": [
                    '-',
                ],
                // 创建人
                "founder|+1": [
                    '唐杰',
                    '蔚向军',
                    '胡建山',
                    '张聪豪',
                ],
                // 最后修改人
                "modifier|+1": [
                    '唐杰',
                    '蔚向军',
                    '胡建山',
                    '张聪豪',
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

let drugflowVerify = new DrugflowVerifyMock();
export const DrugflowVerifyRequest = {
    // 获取数据
    'GET /flow/drugflowverify': (req: MockRequest) => { 
        return drugflowVerify.list(req.queryString);
    },
    // 添加数据列表
    'POST /flow/drugflowverify/add': (req: MockRequest) => {
        console.log(drugflowVerify);
    },
    // 查看
    'GEt /flow/drugflowverify/:id': (req: MockRequest) => {
        return drugflowVerify.view(req.params.id);
    },
    // 保存数据
    'POST /flow/drugflowverify/:id': (req: MockRequest) => {
        drugflowVerify.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /flow/drugflowverify': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            drugflowVerify.remove(req.queryString.id);
        }
    },
};