<script setup lang="ts">
import { ArrowRight, Github, Link, Sparkles, Shield, Globe } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- 网格背景 -->
    <div class="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />

    <div class="relative">
      <!-- Navigation -->
      <nav class="border-b border-border/40 sticky top-0 z-50 bg-background/80 backdrop-blur">
        <div class="container mx-auto px-4 py-3 flex items-center justify-between max-w-6xl">
          <a href="/" class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center">
              <Link class="w-4 h-4 text-background" />
            </div>
            <span class="font-bold text-lg">MornURL</span>
          </a>
          <div class="flex items-center gap-4">
            <a href="/dashboard" class="text-sm font-medium hover:text-foreground transition-colors">
              控制台
            </a>
            <a
              href="https://github.com/your-username/mornurl"
              target="_blank"
              class="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github class="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <section class="py-24 md:py-32 px-4 overflow-hidden">
        <div class="container mx-auto max-w-6xl">
          <div class="grid lg:grid-cols-2 gap-16 items-center">
            <!-- 左侧内容 -->
            <div class="space-y-6 relative z-10">
              <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-muted/40 text-xs font-medium hover:bg-muted/60 transition-colors cursor-default">
                <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                开源免费 · MIT 协议
              </div>

              <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                短链接服务，<br />
                <span class="text-muted-foreground">优雅且强大</span>
              </h1>

              <p class="text-lg text-muted-foreground leading-relaxed max-w-lg">
                基于 Vercel 构建的高性能短链接平台。支持自定义短码、密码保护、访问统计，为开发者和团队提供专业的链接管理方案。
              </p>

              <div class="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="/dashboard"
                  class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-foreground text-background font-medium hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  开始使用
                  <ArrowRight class="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/your-username/mornurl"
                  target="_blank"
                  class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border/60 hover:bg-muted/50 transition-all hover:border-foreground/20"
                >
                  <Github class="w-4 h-4" />
                  查看源码
                </a>
              </div>

              <!-- 信任指标 -->
              <div class="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
                <div class="flex items-center gap-2">
                  <Shield class="w-4 h-4" />
                  <span>安全可靠</span>
                </div>
                <div class="flex items-center gap-2">
                  <Globe class="w-4 h-4" />
                  <span>全球加速</span>
                </div>
                <div class="flex items-center gap-2">
                  <Sparkles class="w-4 h-4" />
                  <span>零配置部署</span>
                </div>
              </div>
            </div>

            <!-- 右侧 SVG 插画 -->
            <div class="relative lg:pl-8">
              <div class="relative w-full aspect-square max-w-lg mx-auto">
                <div class="absolute inset-0 bg-gradient-to-br from-indigo-100/50 via-purple-100/30 to-pink-100/50 dark:from-indigo-900/20 dark:via-purple-900/10 dark:to-pink-900/20 rounded-full blur-3xl opacity-60" />
                <svg viewBox="0 0 400 400" class="relative w-full h-full drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="200" cy="200" r="160" class="stroke-border/40" stroke-width="1" stroke-dasharray="8 8" opacity="0.5">
                    <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="60s" repeatCount="indefinite"/>
                  </circle>
                  <path d="M80 200 Q200 100 320 200" class="stroke-muted-foreground/20" stroke-width="2" fill="none" stroke-dasharray="6 6">
                    <animate attributeName="stroke-dashoffset" from="0" to="24" dur="3s" repeatCount="indefinite"/>
                  </path>
                  <path d="M80 200 Q200 300 320 200" class="stroke-muted-foreground/20" stroke-width="2" fill="none" stroke-dasharray="6 6">
                    <animate attributeName="stroke-dashoffset" from="24" to="0" dur="3s" repeatCount="indefinite"/>
                  </path>
                  <g transform="translate(40, 140)">
                    <rect x="0" y="0" width="140" height="80" rx="12" class="fill-background stroke-border" stroke-width="1.5"/>
                    <rect x="12" y="12" width="116" height="8" rx="4" class="fill-muted"/>
                    <rect x="12" y="28" width="80" height="6" rx="3" class="fill-muted/60"/>
                    <rect x="12" y="42" width="100" height="6" rx="3" class="fill-muted/40"/>
                    <circle cx="20" cy="62" r="6" class="fill-green-100 stroke-green-500" stroke-width="2"/>
                    <rect x="32" y="58" width="40" height="8" rx="2" class="fill-green-100"/>
                  </g>
                  <g transform="translate(160, 160)">
                    <circle cx="40" cy="40" r="45" class="fill-foreground/5 stroke-foreground/10" stroke-width="2">
                      <animate attributeName="r" values="45;50;45" dur="3s" repeatCount="indefinite"/>
                      <animate attributeName="opacity" values="0.5;0.2;0.5" dur="3s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="40" cy="40" r="35" class="fill-background stroke-foreground" stroke-width="2"/>
                    <path d="M28 40h24M40 28v24" class="stroke-foreground" stroke-width="3" stroke-linecap="round"/>
                  </g>
                  <g transform="translate(220, 100)">
                    <rect x="0" y="0" width="130" height="70" rx="10" class="fill-background stroke-foreground/20" stroke-width="2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.05))"/>
                    <rect x="10" y="10" width="110" height="20" rx="6" class="fill-foreground"/>
                    <rect x="15" y="16" width="60" height="8" rx="2" class="fill-background"/>
                    <rect x="10" y="38" width="50" height="6" rx="3" class="fill-muted"/>
                    <rect x="10" y="50" width="30" height="6" rx="3" class="fill-green-500/20"/>
                    <text x="12" y="55" font-size="8" class="fill-green-600" font-weight="600">2.4K</text>
                  </g>
                  <g transform="translate(180, 260)">
                    <rect x="0" y="0" width="120" height="60" rx="10" class="fill-background stroke-border" stroke-width="1.5"/>
                    <rect x="10" y="10" width="40" height="6" rx="3" class="fill-muted"/>
                    <rect x="10" y="22" width="100" height="24" rx="6" class="fill-muted/30"/>
                    <polyline points="15,38 35,30 55,35 75,25 95,32 105,28" class="stroke-foreground" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="75" cy="25" r="3" class="fill-foreground"/>
                  </g>
                  <circle cx="100" cy="100" r="3" class="fill-foreground/20">
                    <animate attributeName="cy" values="100;90;100" dur="4s" repeatCount="indefinite"/>
                    <animate attributeName="opacity" values="0.2;0.5;0.2" dur="4s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="300" cy="120" r="2" class="fill-foreground/20">
                    <animate attributeName="cy" values="120;110;120" dur="3s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="320" cy="280" r="4" class="fill-foreground/10">
                    <animate attributeName="cy" values="280;270;280" dur="5s" repeatCount="indefinite"/>
                  </circle>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features - 图文交替布局 -->
      <section class="py-20 px-4 border-t border-border/40">
        <div class="container mx-auto max-w-6xl space-y-32">
          
          <!-- 功能 1: 快速生成 - 左文右图 -->
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="space-y-4 order-2 md:order-1">
              <h2 class="text-2xl md:text-3xl font-bold">快速生成</h2>
              <p class="text-muted-foreground leading-relaxed text-lg">
                输入长链接，立即生成简短 URL。支持自定义短码，让链接更具品牌识别度。智能算法确保生成的短码唯一且易读。
              </p>
              <ul class="space-y-2 text-sm text-muted-foreground">
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  毫秒级生成速度
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  支持自定义短码
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  批量生成支持
                </li>
              </ul>
            </div>
            <div class="relative order-1 md:order-2">
              <div class="aspect-[4/3] max-w-lg mx-auto relative">
                <div class="absolute inset-0 bg-gradient-to-br from-amber-100/80 to-orange-100/60 dark:from-amber-900/30 dark:to-orange-900/20 rounded-2xl" />
                <svg viewBox="0 0 400 300" class="w-full h-full relative p-6" fill="none">
                  <!-- 背景装饰 -->
                  <circle cx="350" cy="50" r="30" class="fill-amber-200/30" />
                  <circle cx="30" cy="250" r="20" class="fill-orange-200/30" />
                  
                  <!-- 主界面 -->
                  <rect x="50" y="40" width="300" height="220" rx="16" class="fill-background stroke-border" stroke-width="2"/>
                  
                  <!-- 标题栏 -->
                  <rect x="70" y="60" width="120" height="12" rx="6" class="fill-foreground"/>
                  <rect x="70" y="80" width="80" height="8" rx="4" class="fill-muted"/>
                  
                  <!-- 输入框 -->
                  <rect x="70" y="110" width="260" height="50" rx="10" class="fill-muted/20 stroke-muted" stroke-width="1"/>
                  <rect x="85" y="128" width="180" height="8" rx="4" class="fill-muted"/>
                  <rect x="275" y="120" width="40" height="30" rx="6" class="fill-amber-500"/>
                  <path d="M290 128 L295 135 L300 128" class="stroke-white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  
                  <!-- 生成结果卡片 -->
                  <rect x="70" y="180" width="200" height="60" rx="12" class="fill-foreground shadow-lg"/>
                  <rect x="90" y="195" width="100" height="10" rx="5" class="fill-background"/>
                  <rect x="90" y="215" width="60" height="8" rx="4" class="fill-background/60"/>
                  
                  
                  <!-- 小装饰：对勾 -->
                  <circle cx="320" cy="100" r="15" class="fill-green-100 stroke-green-500" stroke-width="2"/>
                  <path d="M314 100 L318 104 L326 96" class="stroke-green-600" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- 功能 2: 密码保护 - 左图右文 -->
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="relative order-1">
              <div class="aspect-[4/3] max-w-lg mx-auto relative">
                <div class="absolute inset-0 bg-gradient-to-br from-blue-100/80 to-indigo-100/60 dark:from-blue-900/30 dark:to-indigo-900/20 rounded-2xl" />
                <svg viewBox="0 0 400 300" class="w-full h-full relative p-6" fill="none">
                  <!-- 背景装饰 -->
                  <circle cx="50" cy="50" r="25" class="fill-blue-200/30" />
                  <circle cx="350" cy="250" r="35" class="fill-indigo-200/30" />
                  
                  <!-- 浏览器窗口 -->
                  <rect x="40" y="30" width="320" height="240" rx="16" class="fill-background stroke-border" stroke-width="2"/>
                  
                  <!-- 地址栏 -->
                  <rect x="60" y="50" width="280" height="30" rx="8" class="fill-muted/30"/>
                  <circle cx="75" cy="65" r="6" class="fill-red-400"/>
                  <circle cx="95" cy="65" r="6" class="fill-amber-400"/>
                  <circle cx="115" cy="65" r="6" class="fill-green-400"/>
                  <rect x="140" y="58" width="180" height="14" rx="7" class="fill-background"/>
                  <rect x="150" y="62" width="100" height="6" rx="3" class="fill-muted"/>
                  
                  <!-- 锁图标大背景 -->
                  <circle cx="200" cy="150" r="50" class="fill-blue-50 stroke-blue-200" stroke-width="2"/>
                  
                  <!-- 锁头主体 -->
                  <rect x="175" y="140" width="50" height="40" rx="8" class="fill-foreground"/>
                  <!-- 锁钩 -->
                  <path d="M185 140 V125 A15 15 0 0 1 215 125 V140" class="stroke-foreground" stroke-width="8" fill="none" stroke-linecap="round"/>
                  <!-- 钥匙孔 -->
                  <circle cx="200" cy="155" r="6" class="fill-background"/>
                  <rect x="197" y="155" width="6" height="10" rx="3" class="fill-background"/>
                  
                  <!-- 密码输入框 -->
                  <rect x="120" y="210" width="160" height="40" rx="8" class="fill-muted/20 stroke-border" stroke-width="1"/>
                  <circle cx="140" cy="230" r="4" class="fill-muted-foreground"/>
                  <circle cx="160" cy="230" r="4" class="fill-muted-foreground"/>
                  <circle cx="180" cy="230" r="4" class="fill-muted-foreground"/>
                  <circle cx="200" cy="230" r="4" class="fill-muted-foreground"/>
                  <circle cx="220" cy="230" r="4" class="fill-muted-foreground"/>
                  <circle cx="240" cy="230" r="4" class="fill-muted-foreground"/>
                  <circle cx="260" cy="230" r="4" class="fill-blue-500"/>
                  
                  
                  <!-- 安全提示 -->
                </svg>
              </div>
            </div>
            <div class="space-y-4 order-2">
              <h2 class="text-2xl md:text-3xl font-bold">密码保护</h2>
              <p class="text-muted-foreground leading-relaxed text-lg">
                为敏感链接设置访问密码，确保只有授权用户才能访问目标页面。支持自定义密码提示，平衡安全性与用户体验。
              </p>
              <ul class="space-y-2 text-sm text-muted-foreground">
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  AES-256 加密存储
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  自定义密码提示
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  访问日志记录
                </li>
              </ul>
            </div>
          </div>

          <!-- 功能 3: 点击统计 - 左文右图 -->
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="space-y-4 order-2 md:order-1">
              <h2 class="text-2xl md:text-3xl font-bold">点击统计</h2>
              <p class="text-muted-foreground leading-relaxed text-lg">
                实时追踪链接点击数据，包括访问来源、设备类型和地理位置分布。可视化图表帮助您深入了解链接表现。
              </p>
              <ul class="space-y-2 text-sm text-muted-foreground">
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  实时数据更新
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  地理分布热力图
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  设备与浏览器分析
                </li>
              </ul>
            </div>
            <div class="relative order-1 md:order-2">
              <div class="aspect-[4/3] max-w-lg mx-auto relative">
                <div class="absolute inset-0 bg-gradient-to-br from-emerald-100/80 to-teal-100/60 dark:from-emerald-900/30 dark:to-teal-900/20 rounded-2xl" />
                <svg viewBox="0 0 400 300" class="w-full h-full relative p-6" fill="none">
                  <!-- 背景装饰 -->
                  <circle cx="360" cy="40" r="25" class="fill-emerald-200/30" />
                  <circle cx="40" cy="260" r="20" class="fill-teal-200/30" />
                  
                  <!-- 仪表盘卡片 -->
                  <rect x="30" y="20" width="340" height="260" rx="16" class="fill-background stroke-border" stroke-width="2"/>
                  
                  <!-- 标题 -->
                  <rect x="50" y="40" width="100" height="12" rx="6" class="fill-foreground"/>
                  <rect x="50" y="58" width="60" height="8" rx="4" class="fill-muted"/>
                  
                  <!-- 大数字展示 -->
                  <rect x="50" y="80" width="150" height="80" rx="12" class="fill-emerald-50 stroke-emerald-200" stroke-width="1"/>
                  <text x="70" y="110" font-size="12" class="fill-emerald-600" font-weight="600">总点击量</text>
                  <text x="70" y="145" font-size="32" class="fill-emerald-700" font-weight="bold">12.5K</text>
                  
                  <!-- 右侧趋势指示 -->
                  <rect x="220" y="80" width="130" height="80" rx="12" class="fill-foreground"/>
                  <text x="240" y="110" font-size="12" class="fill-background/70">较上周</text>
                  <text x="240" y="145" font-size="24" class="fill-background" font-weight="bold">+23%</text>
                  <path d="M320 120 L330 110 L340 115" class="stroke-emerald-400" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                  
                  <!-- 图表区域 -->
                  <rect x="50" y="180" width="300" height="80" rx="10" class="fill-muted/10"/>
                  
                  <!-- 柱状图 -->
                  <rect x="70" y="240" width="25" height="10" rx="2" class="fill-emerald-200"/>
                  <rect x="70" y="225" width="25" height="15" rx="2" class="fill-emerald-300"/>
                  <rect x="70" y="200" width="25" height="25" rx="2" class="fill-emerald-400"/>
                  
                  <rect x="105" y="235" width="25" height="15" rx="2" class="fill-emerald-200"/>
                  <rect x="105" y="215" width="25" height="20" rx="2" class="fill-emerald-300"/>
                  <rect x="105" y="190" width="25" height="25" rx="2" class="fill-emerald-500"/>
                  
                  <rect x="140" y="245" width="25" height="5" rx="2" class="fill-emerald-200"/>
                  <rect x="140" y="220" width="25" height="25" rx="2" class="fill-emerald-300"/>
                  <rect x="140" y="185" width="25" height="35" rx="2" class="fill-emerald-600"/>
                  
                  <rect x="175" y="230" width="25" height="20" rx="2" class="fill-emerald-200"/>
                  <rect x="175" y="205" width="25" height="25" rx="2" class="fill-emerald-300"/>
                  <rect x="175" y="175" width="25" height="30" rx="2" class="fill-emerald-500"/>
                  
                  <rect x="210" y="240" width="25" height="10" rx="2" class="fill-emerald-200"/>
                  <rect x="210" y="215" width="25" height="25" rx="2" class="fill-emerald-300"/>
                  <rect x="210" y="190" width="25" height="25" rx="2" class="fill-emerald-400"/>
                  
                  <rect x="245" y="235" width="25" height="15" rx="2" class="fill-emerald-200"/>
                  <rect x="245" y="200" width="25" height="35" rx="2" class="fill-emerald-500"/>
                  <rect x="245" y="170" width="25" height="30" rx="2" class="fill-emerald-600"/>
                  
                  <rect x="280" y="245" width="25" height="5" rx="2" class="fill-emerald-200"/>
                  <rect x="280" y="220" width="25" height="25" rx="2" class="fill-emerald-300"/>
                  <rect x="280" y="195" width="25" height="25" rx="2" class="fill-emerald-500"/>
                  
                  <rect x="315" y="230" width="25" height="20" rx="2" class="fill-emerald-200"/>
                  <rect x="315" y="205" width="25" height="25" rx="2" class="fill-emerald-300"/>
                  <rect x="315" y="180" width="25" height="25" rx="2" class="fill-emerald-400"/>
                  
                  <!-- 折线趋势 -->
                  <polyline points="82,210 117,200 152,195 187,205 222,215 257,200 292,210 327,205" class="stroke-foreground" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                  
                  <!-- 数据点 -->
                  <circle cx="152" cy="195" r="4" class="fill-background stroke-emerald-600" stroke-width="2"/>
                  <circle cx="257" cy="200" r="4" class="fill-background stroke-emerald-600" stroke-width="2"/>
                </svg>
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- Tech Stack & CTA - 同行布局 -->
      <section class="py-20 px-4 border-t border-border/40 bg-muted/30">
        <div class="container mx-auto max-w-6xl">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            
            <!-- 左侧：技术栈 -->
            <div class="space-y-6">
              <div>
                <h2 class="text-2xl md:text-3xl font-bold mb-2">技术栈</h2>
                <p class="text-muted-foreground">基于现代 Web 技术构建，高性能且易于扩展</p>
              </div>
              
              <div class="flex flex-wrap gap-3">
                <span class="px-4 py-2 rounded-full border border-border/60 bg-background text-sm font-medium hover:border-foreground/30 transition-colors cursor-default">Vercel</span>
                <span class="px-4 py-2 rounded-full border border-border/60 bg-background text-sm font-medium hover:border-foreground/30 transition-colors cursor-default">Vercel Postgres</span>
                <span class="px-4 py-2 rounded-full border border-border/60 bg-background text-sm font-medium hover:border-foreground/30 transition-colors cursor-default">Vue 3</span>
                <span class="px-4 py-2 rounded-full border border-border/60 bg-background text-sm font-medium hover:border-foreground/30 transition-colors cursor-default">TypeScript</span>
                <span class="px-4 py-2 rounded-full border border-border/60 bg-background text-sm font-medium hover:border-foreground/30 transition-colors cursor-default">Shadcn-Vue</span>
                <span class="px-4 py-2 rounded-full border border-border/60 bg-background text-sm font-medium hover:border-foreground/30 transition-colors cursor-default">Tailwind CSS</span>
              </div>
            </div>

            <!-- 右侧：立即使用 -->
            <div class="p-8 rounded-2xl border border-border/60 bg-background relative overflow-hidden">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,foreground/5,transparent_50%)]" />
              <div class="relative z-10 space-y-4">
                <h2 class="text-2xl font-bold">准备好开始了吗？</h2>
                <p class="text-muted-foreground">立即创建你的第一个短链接，完全免费</p>
                <a
                  href="/dashboard"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-foreground text-background font-medium hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  进入控制台
                  <ArrowRight class="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="py-8 border-t border-border/40">
        <div class="container mx-auto px-4 text-center">
          <div class="flex items-center justify-center gap-2 mb-4">
            <div class="w-5 h-5 rounded bg-foreground flex items-center justify-center">
              <Link class="w-3 h-3 text-background" />
            </div>
            <span class="font-bold text-sm">MornURL</span>
          </div>
          <p class="text-xs text-muted-foreground">
            © 2024 MornURL. Built with Shadcn-Vue + Vercel.
          </p>
          <p class="text-xs text-muted-foreground mt-2">
            <a href="https://github.com/your-username/mornurl" target="_blank" class="hover:underline inline-flex items-center gap-1 transition-colors hover:text-foreground">
              <Github class="w-3 h-3" />
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  </div>
</template>
