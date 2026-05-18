# spec-learn
spec学习笔记

## 安装
- node.js>=20.19.0

步骤一：安装cli
- `npm install -g @fission-ai/openspec@latest`
- 验证安装:
`openspec --version`

步骤二：初始化
`openspec init`

## 使用
- 主动触发
```
/openspec:proposal 创建需求
/openspec:apply 执行需求
/openspenc:archive 归档需求
```
- 被动方式
使用关键词，比如spec,proposal 等触发创建规格文件