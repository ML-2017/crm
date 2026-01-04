import { MockRequest } from '@delon/mock';
import { BaseMock } from './base.mock';
import { cloneDeep } from 'lodash';
const Mock = require('mockjs');

interface drugflowFormalMockData extends BaseMock {

}
class DrugflowFormalMock extends BaseMock {
    constructor() {
        super();
        this._allData = (Mock.mock({
            "array|100": [
              {
                "id|50-150": 100,
                // 应用结算
                "applied_settlement|+1": [
                    8332,
                    8304,
                    8331,
                    8326,
                ],
                // 区域经理
                "regional_manager|+1": [
                    '詹雪琼',
                    '孙花魁',
                    '彭雪',
                    '朱威',
                ],
                // 部门名称
                "department|+1": [
                    '广东办事处	',
                    '湖南骨科线',
                    '重庆办事处',
                    '河南办事处',
                ],
                // 业务员
                "salesman|+1": [
                    '王启传',
                    '聂敏',
                    '刘虎',
                    '林国荣',
                ],
                // 省份
                "province|+1": [
                    '海南省',
                    '湖南省',
                    '重庆市',
                    '广西壮族自治区',
                ],
                // 城市
                "city|+1": [
                    '海口市',
                    '邵阳市',
                    '重庆市直辖区',
                    "崇左市",
                ],
                // 流向
                "flow|+1": [
                    '借支流向',
                    '商业流向',
                ],
                // 配送公司
                "distribution_company|+1": [
                    '海南正飞药业有限公司',
                    '湖南省天宏药业有限公司',
                    '重庆森邦医药有限公司',
                    '广西圣康新药特药销售有限责任公司',
                ],
                // 配送日期
                "distribution_date|+1": Mock.Random.date('yyyy-MM-dd'),
                // 终端名称
                "terminal_name|+1": [
                    '海口市中医院',
                    '牛马司镇卫生院',
                    '崇左市人民医院',
                    '宾阳县人民医院',
                ],
                // 货品名称
                "goods_name|+1": [
                    {id:'313', name: '藤黄健骨片'},
                    {id:'308', name: '复胃散片'},
                    {id:'509', name: '慈航胶囊'},
                    {id:'516', name: '复方苦木消炎分散片'},
                ],
                // 货品规格
                "goods_rule|+1": [
                    '0.5g×12片/板×2板/盒×400盒/件',
                    '0.5g×12片/板×3板/盒×400盒/件',
                    '0.3g×12粒/板×2板/盒×400盒/件',
                    '0.28g×12片/板×4板/盒×300盒/件',
                ],
                // 货品批号
                "goods_code|+1": [
                    '181202',
                    '180602',
                    '180406',
                    '180902',
                ],
                // 流向数量
                "flow_num|+1": [
                    400,
                    60,
                    50,
                    190,
                ],
                // 货品销售单价
                "goods_price|+1": [
                    30.700,
                    36.860,
                    17.190,
                    22.940,
                ],
                // 借支原因
                "borrowing_reason|+1": [
                    '流向借支',
                    '商业借支',
                ],
                // 归还日期
                "return_date|+1": Mock.Random.date('yyyy-MM-dd'),
                // 发货单号
                "delivery_num|+1": [
                    '0000323933',
                    '0000322965',
                    '0000324408',
                    '0000323775',
                ],
                // 销售申请单单号
                "sales_application_num|+1": [
                    '386106',
                    '385042',
                    '386456',
                    '386007',
                ],
                // 备注
                "remark|+1": [
                    '-',
                ],
                // 已归还数量
                "returned_num|+1": [
                    0,
                ],
                // 未归还数量
                "noReturn_num|+1": [
                    400,
                    0,
                    800,
                    2800,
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

let drugflowFormal = new DrugflowFormalMock();
export const DrugflowFormalRequest = {
    // 获取数据
    'GET /flow/drugflowformal': (req: MockRequest) => { 
        return drugflowFormal.list(req.queryString);
    },
    // 添加数据列表
    'POST /flow/drugflowformal/add': (req: MockRequest) => {
        console.log(drugflowFormal);
    },
    // 查看
    'GEt /flow/drugflowformal/:id': (req: MockRequest) => {
        return drugflowFormal.view(req.params.id);
    },
    // 保存数据
    'POST /flow/drugflowformal/:id': (req: MockRequest) => {
        drugflowFormal.save(req.params.id, req.body);
    },
    // 删除数据
    'DELETE /flow/drugflowformal': (req:MockRequest) => {
        if(req.queryString && req.queryString.id) {
            drugflowFormal.remove(req.queryString.id);
        }
    },
};