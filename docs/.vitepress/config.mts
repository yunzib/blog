import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "不知所云",
  description: "博客，笔记，教程",
  base: '/blog/',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    i18nRouting: true,
    langMenuLabel: "Change language",
    nav: [
      { text: 'Home', link: '/' },
      { text: 'STM32', link: '/stm32/1. STM32CubeMX 安装'},
      { text: '工具集', link: '/toolkit/1. ubuntu samba 快速安装启用' },
      { text: 'ArmLinux', link: '/arm_linux/1. 泰山派rk3566buildroot-sdk编译' }

    ],

    sidebar: {
      '/arm_linux/': [
        {
          text: 'ArmLinux',
          items: [
            {
              text: 'RK3566',
              items: [
                { text: '1. 泰山派rk3566buildroot-sdk编译', link: '/arm_linux/1. 泰山派rk3566buildroot-sdk编译' },
              ]
            },

          ]
        },
      ],
      '/toolkit/': [
        {
          text: '工具集',
          items: [
            { text: '1. ubuntu samba 快速安装启用', link: '/toolkit/1. ubuntu samba 快速安装启用' },
            { text: '2.nodejs安装', link: '/toolkit/2.nodejs安装' },
            { text: '3.opencode使用', link: '/toolkit/3.opencode使用.md' },
          ]
        },
      ],
      '/stm32/': [
        {
          text: 'stm32',
          items: [
            { text: '1. STM32CubeMX 安装', link: '/stm32/1. STM32CubeMX 安装' },
            { text: '2. STM32CubeMX 使用及工程创建', link: '/stm32/2. STM32CubeMX 使用及工程创建' },
            { text: '3. STM32 时钟系统分配', link: '/stm32/3. STM32 时钟系统分配' },
            { text: '4. stm32vscode环境配置', link: '/stm32/4. stm32vscode环境配置' },
            { text: '5. 串口及STLink驱动安装', link: '/stm32/5. 串口及STLink驱动安装' },
            { text: '6. vscode 工程初始化及编译运行', link: '/stm32/6. vscode 工程初始化及编译运行' },
          ]
        }
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
