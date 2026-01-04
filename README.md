## 简述
bjx-crm于[angaular] (https://angular.cn/) 8.0开发

## 测试帐号
- 帐号: 963
- 密码: 123321

## 分支
- main 主分支 （线上bug从main分支切一个分支出来开发，完后提交合并请求到main分支）；
- release 预发布分支 （新功能开发从release切新分支开发，一个功能一个分支）；
- dev 开发分支 （测试统一发布到dev）；

## 结构
```
├── _mock                                       # Mock 数据规则
├── src
│   ├── app
│   │   ├── core                                # 核心模块
│   │   │   ├── i18n
│   │   │   ├── net
│   │   │   │   └── default.interceptor.ts      # 默认HTTP拦截器
│   │   │   ├── services
│   │   │   │   └── startup.service.ts          # 初始化项目配置
│   │   │   └── core.module.ts                  # 核心模块文件
│   │   ├── layout                              # 通用布局
|   |   ├── directive                           # 全局指令
|   |   ├── intterface                          # 一些接口定义描述
|   |   ├── models                              # 一些数据处理类
|   |   ├── pipe                                # 管道
|   |   ├── selects                             # select-modal弹框组件常用配置
|   |   ├── service                             # api数据接口
|   |   ├── utils                               # 自定义工具函数
│   │   ├── routes
│   │   │   ├── **                              # 业务目录
│   │   │   ├── routes.module.ts                # 业务路由模块
│   │   │   └── routes-routing.module.ts        # 业务路由注册口
│   │   ├── shared                              # 共享模块
│   │   │   └── shared.module.ts                # 共享模块文件
│   │   ├── app.component.ts                    # 根组件
│   │   └── app.module.ts                       # 根模块
│   │   └── delon.module.ts                     # @delon模块导入
│   ├── assets                                  # 本地静态资源
│   ├── environments                            # 环境变量配置
│   ├── styles                                  # 样式目录
└── └── style.less                              # 样式引导入口
```

## 主要依赖
- [ng-zorro-antd] (https://ng.ant.design/docs/introduce/zh)
- [ng-alain] (https://ng-alain.com/version/8.x/)
- [lodash] (https://www.lodashjs.com/)
- [rxjs] (https://rxjs.dev/)
- [viewerjs] 一款图片查看插件 (https://fengyuanchen.github.io/viewerjs/)
- [date-fns] 日期处理 (https://github.com/date-fns/date-fns#readme)
- [better-scroll] 滚动处理插件 (https://github.com/ustbhuangyi/better-scroll/blob/master/README_zh-CN.md)
- [echarts] 可视化图表库 (https://echarts.apache.org/zh/index.html) 

## 安装
 - npm install
 - npm run hmr

# 环境配置
environments
 - environment.hmr.ts  开发环境变量
 - environment.prod.ts 正式环境变量
 - environment.test.ts 测试环境变量
 - ...其他可忽略

## 打包编译
 - npm run build-test 打包到测试
 - npm run build-rel 打包到预发布
 - npm run build-prod 打包到正式
