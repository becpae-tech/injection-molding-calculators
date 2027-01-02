# 首批三款工具的复算与偏差对照

[英文推导和完整数值表](methods.md) · [逐项复核登记](review.json) · [复算代码](../tests/methods.test.mjs)

以下为公开算例、合成时序和数值复算，尚无独立工程师签署的实测结论。可在源码目录运行 `node --test tests/methods.test.mjs` 复现。

## C03 缩水率

[KEYENCE](https://www.keyence.com/ss/products/measure-sys/machining/formula/injection-molding.jsp) 的公开算例中，型腔为 400 mm，成品为 399 mm。差值 1 mm 除以型腔长度，得 0.25%。再反算两种长度可以检验公式实现。[ISO 294-4:2018](https://www.iso.org/standard/70413.html) 的公开摘要区分了沿流向、垂直流向以及成型与后收缩。这里只引用摘要中的方法范围。

做实测时须预先确定牌号和收缩率，使用另一组样件验证。记录方向、调湿条件、取样时间、测量温度、基准及不确定度。同一组数据反求再代回，不能检验预测精度。

## C06 成型周期

[Autodesk Moldflow](https://help.autodesk.com/cloudhelp/2015/ENU/MoldflowComm/files/GUID-0D68C3B7-B64C-419C-B114-C5DABF71FECA.htm) 区分保压、冷却及模具动作。[ENGEL](https://www.engelglobal.com/en/blog/tips-for-process-optimisation-in-injection-moulding) 说明可利用冷却时间完成塑化。以下是自建算例。以开始填充为第 0 秒，填充 4 秒，保压 6 秒，冷却剩余 15 秒，其他动作共 5 秒，合模只计一次。

- 第 10 至 18 秒回料，与剩余冷却同时开始，周期 30 秒。
- 第 25 至 33 秒回料，完全串行，周期 38 秒。
- 第 21 至 29 秒回料，仅部分重叠，周期 34 秒。此时用“实测周期”计算理论产能，不能直接套用前两种调度。

实测复核需要同一时钟的工序起止时间，并用相邻周期起点差复核预测值。

## C09 冷却时间

[University of New Mexico · p. 10](https://www.unm.edu/~megrad/Heat/Fall_2011.pdf#page=10) 的平板导热解取两面恒温极限，在中心求温度。原式用半厚，本项目输入全厚。[Autodesk Moldflow](https://help.autodesk.com/cloudhelp/2017/ENU/MoldflowComm-UsersGuide/files/GUID-AB418281-9302-4465-A007-7D7EB5388794.htm) 说明保压后的冷却阶段。C09 自充填结束计时，因此传给 C06 前须扣掉一次保压时间，剩余时间最低为零。

另用显式有限差分法，把全壁厚依次分成 40、80、160 段。四组合成输入下，最细网格与级数解相对差最大约 0.00823%。0.02% 为本项目数值回归门槛，不代表工厂生产精度。接触热阻、相变、复杂拐角均需另行验证。

示例中，充填 1.2 秒，保压 2.5 秒，回料 2 秒，其他动作 2.8 秒，两穴，回料与剩余冷却同时开始。总冷却 11.90 秒，剩余 9.40 秒，周期为 15.90 秒，约 453 件/小时。误传总冷却时间会得到 18.40 秒，约 391 件/小时。现场需记录中心测点温度曲线，开模信号不能替代中心温度阈值。

## 本地对照工厂记录

在源码目录执行以下 PowerShell 命令。

```powershell
Get-Content -Raw examples/review-cases.json | node examples/deviations.mjs
```

将[输入样例](../examples/review-cases.json)复制到仓库以外，按项目另行填写。样例和容差均为演示，其中一条故意超差。每项使用匿名编号 caseId，填写工况 conditions、输入 input、实测值 observed、单位 unit、预先确定的绝对容差 tolerance。实测或文献记录将 kind 设为 measured 或 literature，另填来源 reference 和同单位的不确定度 uncertainty。

C03 对照成品尺寸 mm，C06 对照按工序预测的总周期 s，C09 对照从充填结束到中心温度降至目标的秒数。正偏差表示预测偏高，相对偏差按绝对差除以正的观测值计算。工具不会用不确定度自动放宽容差，不会上传文件、写入复核登记或签发通过结论。输入和结果未经授权均不得公开。
