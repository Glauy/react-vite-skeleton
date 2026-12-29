# 去 AI 感摄影美术指导规范（Image Art Direction） · v4.2.0

> 即使排版与色彩系统完全达标，一张「对称工具摆拍 + 假屏幕指点 + HDR 塑料光」的配图也能在 0.5 秒内让整个页面显得廉价。本规范提炼纯通用的编辑摄影五条红线，用于生成或筛选页面配图提示词。**仅适用于需要真实氛围影像的区域；产品 UI 一律由真实代码/DOM 渲染，绝不用摄影图冒充界面。**

---

## 一、五条去 AI 感摄影红线

### 1. 指定物理镜头与底片光学特征（Optical Signature）

在生成提示词中**删除** `"8k ultra detailed, hyperrealistic, masterpiece, cinematic glow, neon rim light"` 等泛化 AI 修饰词，改为与页面气质匹配的物理器材光学特征：

| 页面气质（Register） | 推荐物理光学特征（英文提示词锚点） | 影调关键词 |
| :--- | :--- | :--- |
| **编辑 / 人文（Editorial）** | Medium-format 65mm f/4, natural portra-style color film grain | 自然窗光、柔和高光滚落、轻微底片颗粒 |
| **空间 / 建筑（Spatial）** | Medium-format 80mm f/2.8, architectural daylight film | 侧向安静天光、低饱和石材与原木本色、无过度锐化 |
| **工具 / SaaS（物景隐喻）** | 35mm rangefinder f/2, documentary natural light | **禁止拍电脑屏幕或软件界面**；只拍建筑光影、纸本装帧、精密实体道具 |
| **硬件 / 精密（Hardware）** | 120mm macro, soft diffused overhead box | 深沉哑光底面、克制的金属漫反光、物理浅景深衰减 |

### 2. 单一视觉重心 + 35–45% 负空间（Single Subject + Negative Space）

- 每张图只拍 **1 个克制的主体**（一道墙面光影切面、一个实体材质微距、一件静置器皿）。
- 将主体偏置于三分点，周围保留 **35%–45%** 的干净墙面、地面、水面或暗室留白，方便页面文字与呼吸感排版落位。

### 3. 单向自然光源（Single Directional Daylight）

- 仅使用阴天北窗漫射光、真实户外自然光或单一受控顶灯。
- **严禁**蓝橙双色轮廓光（Teal-Orange Rim Light）、人造雾气丁达尔光柱、浮夸霓虹反光。

### 4. “三不拍”铁律（Strict Negative Guardrails）

1. **不拍**人物微笑着手指指向屏幕、白板或分镜板的商务摆拍。
2. **不拍**桌面上对称整齐排开超过 3 件工具或道具的“货架陈列”。
3. **不拍**画面内带有可读伪文字、假图表、激光线或网页 UI 截面的合成图。

### 5. 明暗极性与宿主表面锁定（Tonal Polarity Lock）

- **暗调舞台页面**：配图必须压暗中间调（low-key overcast / subdued dark ambience），防止高亮度糖水图把深色页面“刺穿”。
- **温润暖纸 / 浅底页面**：配图保持低反差、柔和中间调与微暖灰平衡，让图片像印刷在纸面上一样自然融接，而不是硬贴上去的塑料贴片。

---

## 二、通用提示词拼装模板

```text
[Single restrained subject placed off-center] with 35–45% clean negative space on [host-matched surface].
Shot on [physical lens/focal length from table above], [single directional natural light source],
gentle highlight roll-off, authentic subtle film grain, natural shallow depth of field.
Palette locked to [muted warm paper / cool limestone / low-key graphite] matching host page polarity.
No pointing at screens, no crowded flatlay (>3 tools), no readable text or UI charts,
no HDR micro-contrast, no dual-tone rim light, no artificial fog rays.
```
