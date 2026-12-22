# 影界 · 全身医学影像解剖图谱与病例 (RadAtlas CN v2.0)

面向医学影像科医师与初学者的全中文、离线优先、Android 适配软件，覆盖 **X线/DR、CT、CTA、MRI** 全模态。

## 下载与安装（Android）

- **直接下载 v2.0.0 APK（免登录，约 3.6 MB）**：
  https://github.com/zc415/radatlas-cn/raw/main/RadAtlasCN-v2.0.apk
- 适用系统：Android 7.0+（`minSdk 24` / `targetSdk 35`），已通过 APK Signature Scheme v2 / v3 签名验证
- 离线内置全部教学影像、分段图谱、危急值库与临床病例，飞行模式亦可完整阅片

## v2.0 核心升级

1. **彻底修复安卓竖屏显示与触控滑动**：严格约束 `viewer-workspace` / `pacs-frame` 宽度消除右侧裁切；100% 视图下启用 `touch-action: pan-y` 支持在图片上流畅上下滑动页面；精简顶栏单行显示。
2. **移除「工具」页签 → 新增「危急值」全库（33 项）**：依据国家卫健委质控指标(2024)与出血性疾病共识(2023)，覆盖 7 大系统（一级极危 27 项 / 二级紧急 6 项），附量化触发阈值、必报清单、防误诊陷阱及一键复制标准电话直报话术。
3. **解剖与血管分段精细化升级**：
   - 脑基底节 MRI 升级至 **16 点精标**（内囊三部、壳核/苍白球、外囊/屏状核、透明隔、脉络丛等）
   - Willis 环 3D CTA 升级至 **14 段精标**（AComA/PComA/M1–M3/A1–A2/P1–P2/V4/PICA）
   - 主动脉 CTA 标注 **Ishimaru Z0–Z6**，HRCT 肺窗标注 **RS3/RS6/LS6 + IASLC 7/10R**，肝脏增强 CT 标注 **Couinaud S1/S2-3/S4/S7/S8**
   - 新增「**权威血管/器官分段大全**」专题：Bouthillier ICA C1–C7、MCA/ACA/PCA/VA、SCCT/AHA 冠脉 18 段、Ishimaru Z0–Z11、Couinaud S1–S8、IASLC 1–14 站、肺段、颈淋巴结 Robbins I–VII。
4. **病例库与征象词典大幅扩充**：精讲病例增至 **29 例**（含 14 例危急值专题，覆盖最新 Lung-RADS v2026、BI-RADS v2025、2024 McDonald、WHO CNS5 2021、ATS 2022 UIP、Bosniak v2019、ARCO 2019、CAD-RADS 2.0、PI-RADS v2.1），经典与危急值征象增至 **23 个**。

## 教学声明

本软件内置影像含 AI 生成 PACS 教学示意影像与矢量断层图，仅供医学影像教学、规培复习与学术参考，**不作为临床诊断依据**。
