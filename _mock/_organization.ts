import { MockRequest, MockStatusError } from '@delon/mock';
// TIPS: mockjs 一些优化细节见：http://ng-alain.com/docs/mock

function genData(params?: any) {
    return [{
        title: '湖南方盛股份有限公司',
        key: '001',
        children: [{
            title: '营销中心',
            key: '0010',
            children: [{
                title: 'KA事业部',
                key: '001333332',
            }, {
                title: '金蓓贝事业部',
                key: '00111222'
            }, {
                title: '血塞通事业部',
                key: '00100002',
            }, {
                title: '医学部',
                key: '0011112',
                children: [{
                    title: '临床部',
                    key: '23132',
                }],
            }, {
                title: '营销中心办公室',
                key: '0234556012',
            }, {
                title: '招标小组',
                key: '0017892',
            }, {
                title: '直供终端事业部',
                key: '009876512',
            }, {
                title: '总代事业部',
                key: '00111112',
            }, {
                title: '医院事业部',
                key: '0012222',
                children: [{
                    title: '华北片区',
                    key: '21321',
                    children: [{
                        title: '辽宁办事处',
                        key: '5451',
                    }],
                }, {
                    title: '华东片区',
                    key: '2121',
                    children: [{
                        title: '安徽办事处',
                        key: '211',
                    }, {
                        title: '华东客服组',
                        key: '4555',
                    }, {
                        title: '江苏办事处',
                        key: '2565',
                    }, {
                        title: '江西办事处',
                        key: '5468',
                    }, {
                        title: '上海办事处',
                        key: '54865',
                    }, {
                        title: '浙江办事处',
                        key: '98798',
                    }],
                }, {
                    title: '华西片区',
                    key: '23135',
                    children: [{
                        title: '湖北办事处',
                        key: '12',
                    }, {
                        title: '陕西办事处',
                        key: '251',
                    }, {
                        title: '云南办事处',
                        key: '322',
                    }, {
                        title: '重庆办事处',
                        key: '4353',
                    }],
                }, {
                    title: '医院事业部直辖办',
                    key: '355',
                    children: [{
                        title: '广东办事处',
                        key: '347773',
                    }, {
                        title: '湖南办事处',
                        key: '3456',
                        children: [{
                            title: '湖南妇儿线',
                            key: '3434',
                        }, {
                            title: '湖南骨科线',
                            key: '5656',
                        }, {
                            title: '湖南综合线',
                            key: '3541210',
                        }],
                    }, 
                    {
                        title: '四川办事处',
                        key: '343',
                    }],
                }, {
                    title: '华中片区',
                    key: '54684',
                    children: [{
                        title: '河北办事处',
                        key: '232',
                    }, {
                        title: '河南办事处',
                        key: '4354',
                    }, {
                        title: '山东办事处',
                        key: '787',
                    }, {
                        title: '山西办事处',
                        key: '9787',
                    }, {
                        title: '北京办事处',
                        key: '2435',
                    }],
                }],
            }, {
                title: '零货部',
                key: '0066612',
            }, {
                title: '第三终端',
                key: '0012',
            }],
        }, {
            title: '客户部',
            key: '0011',
        }]
    }]
    };

export const ORGANIZATION = {
    '/organizationTree': (req: MockRequest) => genData(),
    // 发送 Status 错误
    '/404': () => {
        throw new MockStatusError(404);
    },
};