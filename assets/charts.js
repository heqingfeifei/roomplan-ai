/**
 * @file charts.js
 * @description RoomPlan AI 创意方案页面图表脚本
 * @author Trae
 */

(function() {
  // 读取 CSS 变量
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // ========== Chart: 中国智能家居市场规模预测 ==========
  var chartMarket = echarts.init(document.getElementById('chart-market'), null, { renderer: 'svg' });

  chartMarket.setOption({
    animation: false,
    tooltip: {
      trigger: 'axis',
      appendToBody: true,
      backgroundColor: '#fff',
      borderColor: rule,
      textStyle: { color: ink }
    },
    legend: {
      data: ['市场规模（亿元）', '增长率（%）'],
      bottom: 0,
      textStyle: { color: muted }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['2023', '2024', '2025', '2026', '2027', '2028'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted }
    },
    yAxis: [
      {
        type: 'value',
        name: '亿元',
        nameTextStyle: { color: muted },
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: bg2 } },
        axisLabel: { color: muted }
      },
      {
        type: 'value',
        name: '增长率',
        nameTextStyle: { color: muted },
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { color: muted, formatter: '{value}%' }
      }
    ],
    series: [
      {
        name: '市场规模（亿元）',
        type: 'bar',
        barWidth: '40%',
        itemStyle: {
          color: accent,
          borderRadius: [4, 4, 0, 0]
        },
        data: [6800, 8200, 9800, 11500, 13200, 15000]
      },
      {
        name: '增长率（%）',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { color: accent2, width: 2.5 },
        itemStyle: { color: accent2, borderWidth: 2, borderColor: '#fff' },
        data: [18.5, 20.6, 19.5, 17.3, 14.8, 13.6]
      }
    ]
  });

  window.addEventListener('resize', function() {
    chartMarket.resize();
  });
})();
