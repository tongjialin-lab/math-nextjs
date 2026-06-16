import type { Formula } from './types';

export const allFormulas: { category: string; formulas: Formula[] }[] = [
  {
    category: '椭圆',
    formulas: [
      { id: 'f1', name: '标准方程（焦点x轴）', latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\quad (a>b>0)', category: '椭圆', description: 'a 为长半轴，b 为短半轴' },
      { id: 'f2', name: '标准方程（焦点y轴）', latex: '\\frac{y^2}{a^2} + \\frac{x^2}{b^2} = 1 \\quad (a>b>0)', category: '椭圆', description: '焦点在 y 轴上的标准形式' },
      { id: 'f3', name: 'a,b,c 关系', latex: 'b^2 = a^2 - c^2', category: '椭圆', description: 'a 最大' },
      { id: 'f4', name: '离心率', latex: 'e = \\frac{c}{a} \\quad (0<e<1)', category: '椭圆' },
      { id: 'f5', name: '焦点坐标（x轴）', latex: 'F_1(-c,0),\\ F_2(c,0)', category: '椭圆' },
      { id: 'f6', name: '焦点坐标（y轴）', latex: 'F_1(0,-c),\\ F_2(0,c)', category: '椭圆' },
      { id: 'f7', name: '焦半径（x轴）', latex: 'r_1 = a + ex_0,\\ r_2 = a - ex_0', category: '椭圆', description: '左焦半径和右焦半径' },
      { id: 'f8', name: '焦点三角形面积', latex: 'S = b^2 \\tan\\frac{\\theta}{2}', category: '椭圆', description: 'θ = ∠F₁PF₂' },
      { id: 'f9', name: '通径长', latex: 'l = \\frac{2b^2}{a}', category: '椭圆', description: '过焦点垂直于长轴的弦' },
    ],
  },
  {
    category: '双曲线',
    formulas: [
      { id: 'f10', name: '标准方程（焦点x轴）', latex: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1', category: '双曲线' },
      { id: 'f11', name: '标准方程（焦点y轴）', latex: '\\frac{y^2}{a^2} - \\frac{x^2}{b^2} = 1', category: '双曲线' },
      { id: 'f12', name: 'a,b,c 关系', latex: 'c^2 = a^2 + b^2', category: '双曲线', description: 'c 最大' },
      { id: 'f13', name: '离心率', latex: 'e = \\frac{c}{a} > 1', category: '双曲线' },
      { id: 'f14', name: '渐近线（x轴）', latex: 'y = \\pm\\frac{b}{a}x', category: '双曲线' },
      { id: 'f15', name: '渐近线（y轴）', latex: 'y = \\pm\\frac{a}{b}x', category: '双曲线' },
      { id: 'f16', name: '等轴双曲线', latex: 'x^2 - y^2 = a^2,\\ e = \\sqrt{2}', category: '双曲线' },
      { id: 'f17', name: '焦半径（右支）', latex: 'r_1 = ex_0 + a,\\ r_2 = ex_0 - a', category: '双曲线' },
    ],
  },
  {
    category: '抛物线',
    formulas: [
      { id: 'f18', name: '标准方程（向右）', latex: 'y^2 = 2px \\quad (p>0)', category: '抛物线' },
      { id: 'f19', name: '标准方程（向上）', latex: 'x^2 = 2py \\quad (p>0)', category: '抛物线' },
      { id: 'f20', name: '焦点（向右）', latex: 'F(\\frac{p}{2}, 0)', category: '抛物线' },
      { id: 'f21', name: '准线（向右）', latex: 'x = -\\frac{p}{2}', category: '抛物线' },
      { id: 'f22', name: '离心率', latex: 'e = 1', category: '抛物线' },
      { id: 'f23', name: '焦半径', latex: '|PF| = x_0 + \\frac{p}{2}', category: '抛物线', description: '对 y²=2px' },
      { id: 'f24', name: '通径长', latex: 'l = 2p', category: '抛物线' },
      { id: 'f25', name: '焦点弦长', latex: 'l = \\frac{2p}{\\sin^2\\theta}', category: '抛物线', description: 'θ 为倾斜角' },
    ],
  },
  {
    category: '通用公式',
    formulas: [
      { id: 'f26', name: '弦长公式（斜率）', latex: '|AB| = \\sqrt{1+k^2} \\cdot |x_1-x_2|', category: '通用' },
      { id: 'f27', name: '弦长公式（判别式）', latex: '|AB| = \\sqrt{1+k^2} \\cdot \\frac{\\sqrt{\\Delta}}{|a|}', category: '通用' },
      { id: 'f28', name: '中点坐标', latex: 'x_0 = \\frac{x_1+x_2}{2},\\ y_0 = \\frac{y_1+y_2}{2}', category: '通用' },
      { id: 'f29', name: '韦达定理', latex: 'x_1+x_2 = -\\frac{b}{a},\\ x_1x_2 = \\frac{c}{a}', category: '通用' },
    ],
  },
  {
    category: '基本求导公式',
    formulas: [
      { id: 'f30', name: '常数', latex: "(C)' = 0", category: '导数' },
      { id: 'f31', name: '幂函数', latex: "(x^n)' = nx^{n-1}", category: '导数' },
      { id: 'f32', name: '指数函数(e)', latex: "(e^x)' = e^x", category: '导数' },
      { id: 'f33', name: '指数函数(a)', latex: "(a^x)' = a^x \\ln a", category: '导数' },
      { id: 'f34', name: '自然对数', latex: "(\\ln x)' = \\frac{1}{x}", category: '导数' },
      { id: 'f35', name: '一般对数', latex: "(\\log_a x)' = \\frac{1}{x \\ln a}", category: '导数' },
      { id: 'f36', name: '正弦', latex: "(\\sin x)' = \\cos x", category: '导数' },
      { id: 'f37', name: '余弦', latex: "(\\cos x)' = -\\sin x", category: '导数' },
      { id: 'f38', name: '正切', latex: "(\\tan x)' = \\frac{1}{\\cos^2 x}", category: '导数' },
    ],
  },
  {
    category: '导数运算法则',
    formulas: [
      { id: 'f39', name: '和差法则', latex: "(f \\pm g)' = f' \\pm g'", category: '导数' },
      { id: 'f40', name: '数乘法则', latex: "(Cf)' = Cf'", category: '导数' },
      { id: 'f41', name: '乘积法则', latex: "(fg)' = f'g + fg'", category: '导数' },
      { id: 'f42', name: '商的法则', latex: "\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}", category: '导数' },
      { id: 'f43', name: '链式法则', latex: "\\frac{dy}{dx} = f'(u) \\cdot g'(x)", category: '导数' },
    ],
  },
  {
    category: '导数应用公式',
    formulas: [
      { id: 'f44', name: '切线方程', latex: 'y - f(x_0) = f\'(x_0)(x - x_0)', category: '导数' },
      { id: 'f45', name: '经典不等式1', latex: 'e^x \\ge x + 1', category: '导数', description: 'x∈R，等号 x=0' },
      { id: 'f46', name: '经典不等式2', latex: '\\ln(x+1) \\le x', category: '导数', description: 'x>-1，等号 x=0' },
      { id: 'f47', name: '经典不等式3', latex: '\\sin x < x < \\tan x', category: '导数', description: '0<x<π/2' },
    ],
  },
];
