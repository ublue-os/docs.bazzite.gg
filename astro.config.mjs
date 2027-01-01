import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';
import remarkImageSizing from './src/plugins/image-sizing.mjs';
import remarkYoutubeEmbed from './src/plugins/youtube-embed.mjs';

export default defineConfig({
  site: 'https://docs.bazzite.gg',
  integrations: [
    icon(),
    starlight({
      title: 'Bazzite Documentation',
      description:
        'Bazzite is a custom image built upon Fedora Atomic Desktops that brings the best of Linux gaming to all of your devices.',
      logo: { src: './src/assets/favicon.svg' },
      favicon: '/favicon.svg',
      editLink: { baseUrl: 'https://github.com/ublue-os/docs.bazzite.gg/edit/main/' },
      expressiveCode: { shiki: { langAlias: { command: 'sh' } } },
      components: { PageTitle: './src/components/PageTitle.astro', Header: './src/components/Header.astro' },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 6 },
      sidebar: [
        { label: 'Overview', translations: { uk: 'Головна', 'zh-HK': '主頁' }, link: '/' },
        {
          slug: 'General/FAQ',
          label: 'FAQ',
          translations: { uk: 'Поширені запитання', 'zh-HK': '常見問題' },
        },
        {
          label: 'Installation',
          translations: { uk: 'Встановлення', 'zh-HK': '安裝指南' },
          items: [
            {
              slug: 'General/Installation_Guide',
              label: 'Installing Bazzite',
              translations: { uk: 'Встановлення Bazzite', 'zh-HK': '安裝 Bazzite' },
            },
            {
              slug: 'General/Installation_Guide/install-guide',
              label: 'Installation Guide',
              translations: { uk: 'Посібник зі встановлення', 'zh-HK': '安裝教學' },
            },
            {
              slug: 'General/Installation_Guide/post-installation',
              label: 'Post-Installation Setup',
              translations: { uk: 'Налаштування після встановлення', 'zh-HK': '安裝後設定' },
            },
            {
              slug: 'General/Installation_Guide/troubleshoot_guide',
              label: 'Installation Troubleshoot Guide',
              translations: { uk: 'Вирішення проблем зі встановленням', 'zh-HK': '安裝疑難排解' },
            },
            {
              slug: 'General/Installation_Guide/legacy-install',
              label: 'Legacy ISO Installation Guide',
              translations: { uk: 'Встановлення з legacy ISO', 'zh-HK': '舊版ISO安裝教學' },
            },
            {
              slug: 'General/Installation_Guide/alternate-install-guide',
              label: 'Alternative Installation Method',
              translations: { uk: 'Альтернативний спосіб встановлення', 'zh-HK': '備用安裝辦法' },
            },
          ],
        },
        {
          label: 'General',
          translations: { uk: 'Загальне', 'zh-HK': '常用指南' },
          items: [
            {
              slug: 'General',
              label: 'General Guides',
              translations: { uk: 'Загальні посібники', 'zh-HK': '常用教學' },
            },
            {
              slug: 'General/why-choose-bazzite',
              label: 'Why Choose Bazzite?',
              translations: { uk: 'Чому варто обрати Bazzite?' },
            },
            {
              slug: 'General/terms',
              label: 'Dictionary and Terminology',
              translations: { uk: 'Словник і терміни', 'zh-HK': '用語和詞庫' },
            },
            {
              slug: 'General/Fedora_Atomic_Comparison',
              label: 'Comparison of Bazzite and Fedora Atomic Desktop',
              translations: {
                uk: 'Порівняння Bazzite і Fedora Atomic Desktop',
                'zh-HK': 'Bazzite與Fedora原子化發行版',
              },
            },
            {
              slug: 'General/SteamOS_Comparison',
              label: 'SteamOS Comparison',
              translations: { uk: 'Порівняння зі SteamOS', 'zh-HK': '對比SteamOS' },
            },
            {
              slug: 'General/Desktop_Environment_Tweaks',
              label: 'Desktop Environment Tweaks',
              translations: {
                uk: 'Налаштування робочого середовища',
                'zh-HK': '桌面環境個人化、主題與其他設置',
              },
            },
            {
              slug: 'General/VPN',
              label: 'VPN Setup',
              translations: { uk: 'Налаштування VPN', 'zh-HK': '使用VPN' },
            },
            {
              slug: 'General/issues_and_resolutions',
              label: 'Issues & Resolutions',
              translations: { uk: 'Проблеми та їх вирішення', 'zh-HK': '疑難排解' },
            },
            {
              slug: 'General/reporting_bugs',
              label: 'Reporting Bugs',
              translations: { uk: 'Повідомлення про помилки', 'zh-HK': '提交Bug報告' },
            },
            {
              slug: 'General/community-links',
              label: 'Community Resources',
              translations: { uk: 'Ресурси спільноти', 'zh-HK': '社區資源' },
            },
            {
              label: 'Security Policy',
              translations: { uk: 'Політика безпеки', 'zh-HK': '安全性政策' },
              link: 'https://github.com/ublue-os/bazzite/blob/main/SECURITY.md',
            },
            {
              label: 'License',
              translations: { uk: 'Ліцензія', 'zh-HK': '許可證(License)' },
              link: 'https://github.com/ublue-os/bazzite/blob/main/LICENSE',
            },
            {
              label: 'Press Kit',
              translations: { uk: 'Матеріали для преси', 'zh-HK': '新聞資料包' },
              link: 'https://github.com/ublue-os/bazzite/tree/main/press_kit',
            },
            {
              slug: 'General/uninstalling-bazzite',
              label: 'Uninstalling Bazzite',
              translations: { uk: 'Видалення Bazzite', 'zh-HK': '卸載Bazzite' },
            },
          ],
        },
        {
          label: 'Gaming',
          translations: { uk: 'Ігри', 'zh-HK': '遊戲指南' },
          items: [
            {
              slug: 'Gaming',
              label: 'Gaming Guides',
              translations: { uk: 'Посібники з ігор', 'zh-HK': '遊戲指南簡介' },
            },
            {
              slug: 'Gaming/gaming-intro',
              label: 'Introduction to Gaming on Bazzite',
              translations: { uk: 'Вступ до ігор на Bazzite', 'zh-HK': 'Bazzite 遊戲入門' },
            },
            {
              slug: 'Gaming/Hardware_compatibility_for_gaming',
              label: 'Hardware Compatibility for Gaming',
              translations: { uk: 'Сумісність обладнання для ігор', 'zh-HK': '硬體相容性' },
            },
            {
              slug: 'Gaming/Game_Launchers',
              label: 'Game Launchers',
              translations: { uk: 'Ігрові лаунчери', 'zh-HK': '遊戲啟動器' },
            },
            {
              slug: 'Gaming/Managing_and_modding_games',
              label: 'Managing & Modding Games',
              translations: { uk: 'Керування іграми та моди', 'zh-HK': '管理及安裝遊戲模組' },
            },
            {
              slug: 'Gaming/launch-options-env-variables',
              label: 'Launch Options and Environment Variables',
              translations: {
                uk: 'Параметри запуску та змінні середовища',
                'zh-HK': '啟動選項與環境函數',
              },
            },
            {
              slug: 'Gaming/Common_gaming_issues',
              label: 'Common Gaming Issues',
              translations: { uk: 'Поширені проблеми з іграми', 'zh-HK': '遊戲常見問題' },
            },
          ],
        },
        {
          label: 'Bazzite-Deck',
          translations: { uk: 'Bazzite-Deck', 'zh-HK': 'Bazzite掌機版(Bazzite-Deck)' },
          items: [
            {
              slug: 'Handheld_and_HTPC_edition',
              label: 'Bazzite-Deck Guides',
              translations: { uk: 'Посібники з Bazzite-Deck', 'zh-HK': 'Bazzite掌機版索引' },
            },
            {
              slug: 'Handheld_and_HTPC_edition/Steam_Gaming_Mode',
              label: 'Bazzite-Deck General Overview',
              translations: { uk: 'Загальний огляд Bazzite-Deck', 'zh-HK': 'Bazzite掌機版概覽' },
            },
            {
              slug: 'Handheld_and_HTPC_edition/quirks',
              label: 'Steam Gaming Mode Quirks and Workarounds',
              translations: {
                uk: 'Особливості ігрового режиму Steam і способи їх обійти',
                'zh-HK': 'Steam遊戲模式的常見問題與解決辦法',
              },
            },
            {
              label: 'Handheld Compatibility',
              translations: { uk: 'Сумісність портативних пристроїв', 'zh-HK': '掌機相容性' },
              items: [
                'Handheld_and_HTPC_edition/Handheld_Wiki',
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/ASUS_ROG_Ally',
                  label: 'ASUS Handhelds',
                  translations: { uk: 'Портативні пристрої ASUS', 'zh-HK': '華碩' },
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Lenovo_Legion_Go',
                  label: 'Lenovo Handhelds',
                  translations: { uk: 'Портативні пристрої Lenovo', 'zh-HK': '聯想' },
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/GPD_Handhelds',
                  label: 'GPD Handhelds',
                  translations: { uk: 'Портативні пристрої GPD', 'zh-HK': 'GPD' },
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/OneXPlayer_Handhelds',
                  label: 'OneXPlayer Handhelds',
                  translations: { uk: 'Портативні пристрої OneXPlayer', 'zh-HK': 'OneXPlayer' },
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Ayn_Handhelds',
                  label: 'Ayn Handhelds',
                  translations: { uk: 'Портативні пристрої Ayn', 'zh-HK': 'Ayn' },
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Ayaneo_Handhelds',
                  label: 'Ayaneo Handhelds',
                  translations: { uk: 'Портативні пристрої Ayaneo', 'zh-HK': 'Ayaneo' },
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Steam_Deck',
                  label: 'Steam Deck',
                  translations: { uk: 'Steam Deck', 'zh-HK': 'Steam Deck' },
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Other_Handhelds',
                  label: 'Other Handhelds',
                  translations: { uk: 'Інші портативні пристрої', 'zh-HK': '其他掌機' },
                },
              ],
            },
          ],
        },
        {
          label: 'Software',
          translations: { uk: 'Програми', 'zh-HK': '軟件' },
          items: [
            {
              label: 'Installing and Managing Software',
              translations: {
                uk: 'Встановлення застосунків і керування ними',
                'zh-HK': '安裝及管理軟件',
              },
              items: [
                'Installing_and_Managing_Software',
                {
                  slug: 'Installing_and_Managing_Software/software-intro',
                  label: 'Introduction to Installing Software on Bazzite',
                  translations: {
                    uk: 'Вступ до встановлення програм у Bazzite',
                    'zh-HK': 'Bazzite軟件安裝概覽',
                  },
                },
                {
                  slug: 'Installing_and_Managing_Software/Bazzite_Portal',
                  label: 'Bazzite Portal',
                  translations: { uk: 'Bazzite Portal', 'zh-HK': 'Bazzite Portal' },
                },
                {
                  slug: 'Installing_and_Managing_Software/ujust',
                  label: 'ujust Commands',
                  translations: { uk: 'Команди ujust', 'zh-HK': 'ujust 命令行指令' },
                },
                {
                  slug: 'Installing_and_Managing_Software/Flatpak',
                  label: 'Bazaar App Store',
                  translations: {
                    uk: 'Магазин застосунків Bazaar',
                    'zh-HK': 'Bazaar 應用程式商店',
                  },
                },
                {
                  slug: 'Installing_and_Managing_Software/Homebrew',
                  label: 'Homebrew',
                  translations: { uk: 'Homebrew', 'zh-HK': 'Homebrew' },
                },
                {
                  label: 'Containers',
                  translations: { uk: 'Контейнери', 'zh-HK': '容器' },
                  items: [
                    'Installing_and_Managing_Software/Containers',
                    {
                      slug: 'Installing_and_Managing_Software/Distrobox',
                      label: 'Distrobox',
                      translations: { uk: 'Distrobox', 'zh-HK': 'Distrobox' },
                    },
                    {
                      slug: 'Installing_and_Managing_Software/Quadlet',
                      label: 'Quadlet',
                      translations: { uk: 'Quadlet', 'zh-HK': 'Quadlet' },
                    },
                  ],
                },
                {
                  slug: 'Installing_and_Managing_Software/AppImage',
                  label: 'Appimage',
                  translations: { uk: 'AppImage', 'zh-HK': 'Appimage' },
                },
                {
                  slug: 'Installing_and_Managing_Software/rpm-ostree',
                  label: 'rpm-ostree',
                  translations: { uk: 'rpm-ostree', 'zh-HK': 'rpm-ostree' },
                },
                {
                  slug: 'Installing_and_Managing_Software/Waydroid_Setup_Guide',
                  label: 'Waydroid Setup Guide',
                  translations: { uk: 'Налаштування Waydroid', 'zh-HK': 'Waydroid 設置教程' },
                },
              ],
            },
            {
              label: 'Updates, Rollbacks, & Rebasing',
              translations: {
                uk: 'Оновлення, відкати та перебазування',
                'zh-HK': '系統更新與回溯',
              },
              items: [
                'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing',
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/bazzite_updater',
                  label: 'Bazzite Updater',
                  translations: { uk: 'Bazzite Updater', 'zh-HK': 'Bazzite Updater' },
                },
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/updating_guide',
                  label: 'Updating Guide',
                  translations: { uk: 'Посібник з оновлення', 'zh-HK': '系統更新教程' },
                },
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/rolling_back_system_updates',
                  label: 'Rolling Back System Updates',
                  translations: { uk: 'Відкат оновлень системи', 'zh-HK': '回溯系統更新' },
                },
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/rebase_guide',
                  label: 'Rebase Guide',
                  translations: { uk: 'Посібник з перебазування', 'zh-HK': '切換更新頻道' },
                },
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/bazzite_rollback_helper',
                  label: 'Bazzite Rollback Helper',
                  translations: {
                    uk: 'Bazzite Rollback Helper',
                    'zh-HK': 'Bazzite更新助手(bazzite-rollback-helper)',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Advanced',
          translations: { uk: 'Додатково', 'zh-CN': '高级指南', 'zh-HK': '進階指南' },
          items: [
            {
              slug: 'Advanced',
              label: 'Advanced Guides',
              translations: { uk: 'Додаткові посібники', 'zh-CN': '目录', 'zh-HK': '目錄' },
            },
            {
              slug: 'Advanced/add-user-to-group',
              label: 'Adding User to a Group',
              translations: { uk: 'Додавання користувача до групи', 'zh-CN': '将用户添加到组', 'zh-HK': '添加用戶至組別' },
            },
            {
              slug: 'Advanced/Auto-Mounting_Secondary_Drives',
              label: 'Auto-Mounting Secondary Drives',
              translations: {
                uk: 'Автоматичне монтування додаткових дисків',
                'zh-HK': '設置硬盤自動掛載',
              },
            },
            {
              slug: 'Advanced/scopebuddy',
              label: 'Managing Gamescope Using ScopeBuddy',
              translations: {
                uk: 'Керування Gamescope за допомогою ScopeBuddy',
                'zh-HK': '使用ScopeBuddy管理Gamescope渲染器',
              },
            },
            {
              slug: 'Advanced/cardwire',
              label: 'Cardwire',
              translations: { uk: 'Cardwire', 'zh-HK': 'Cardwire' },
            },
            {
              slug: 'Advanced/custom_resolution',
              label: 'Custom Resolutions',
              translations: { uk: 'Власні роздільності екрана', 'zh-HK': '自定義解像度' },
            },
            {
              slug: 'Advanced/bazzite-cli',
              label: 'Bazzite Command Line Tools',
              translations: {
                uk: 'Інструменти командного рядка Bazzite',
                'zh-HK': 'Bazzite 命令行工具',
              },
            },
            {
              slug: 'Advanced/looking-glass',
              label: 'Using Looking-Glass',
              translations: { uk: 'Використання Looking-Glass', 'zh-HK': 'Looking-Glass指南' },
            },
            {
              slug: 'Advanced/Best_Shell_Practices',
              label: 'Best Shell Practices',
              translations: {
                uk: 'Рекомендації щодо роботи з оболонкою',
                'zh-HK': '系統殼層(Shell)設置須知',
              },
            },
            {
              slug: 'Advanced/rescue-and-emergency-mode',
              label: 'Booting to Rescue Mode',
              translations: {
                uk: 'Завантаження в режимі відновлення',
                'zh-HK': '重啟至系統救援模式(Rescue Mode)',
              },
            },
            {
              slug: 'Advanced/Reset_Forgotten_User_Password',
              label: 'Reset Forgotten User Password',
              translations: { uk: 'Скидання забутого пароля користувача', 'zh-CN': '重置用户密码', 'zh-HK': '重置用戶密碼' },
            },
            {
              slug: 'Advanced/swapfile',
              label: 'Using Swap for Additional Memory or Hibernation',
              translations: {
                uk: "Swap для додаткової пам'яті або гібернації",
                'zh-HK': '設置系統內存分頁以擴展內存及啟用休眠模式',
              },
            },
            {
              slug: 'Advanced/plymouth_init',
              label: 'Show Detailed Init Logs During Boot',
              translations: {
                uk: 'Докладний журнал під час завантаження',
                'zh-CN': '系统启动时显示详细日志',
                'zh-HK': '系統啟動時顯示日誌輸出',
              },
            },
            {
              slug: 'Advanced/Punktfunk',
              label: 'Setting up Punktfunk on Bazzite',
              translations: { uk: 'Налаштування Punktfunk у Bazzite' },
            },
            {
              slug: 'Advanced/sunshine',
              label: 'Setting up Sunshine on Bazzite',
              translations: {
                uk: 'Налаштування Sunshine у Bazzite',
                'zh-HK': '使用Sunshine進行遊戲串流',
              },
            },
            {
              slug: 'Advanced/trim-on-luks',
              label: 'Enabling TRIM on LUKS-Encrypted Drives',
              translations: {
                uk: 'Увімкнення TRIM на дисках із шифруванням LUKS',
                'zh-CN': '在 LUKS 加密的分区上启用 TRIM',
                'zh-HK': 'Enabling TRIM on LUKS-Encrypted Drives',
              },
            },
            {
              slug: 'Advanced/dracut-and-initramfs',
              label: 'How to Modify Initramfs and Dracut',
              translations: {
                uk: 'Як змінити initramfs і dracut',
                'zh-HK': '如何更改Initramfs和Dracut',
              },
            },
            {
              slug: 'Advanced/creating_custom_image',
              label: 'Creating A Custom Bazzite Image',
              translations: {
                uk: 'Створення власного образу Bazzite',
                'zh-HK': '創建自定義Bazzite系統映像檔',
              },
            },
          ],
        },
        {
          label: 'Bazzite-DX',
          translations: { uk: 'Bazzite-DX', 'zh-HK': 'Bazzite-DX' },
          link: 'https://dev.bazzite.gg',
        },
        {
          label: 'Contribute',
          translations: { uk: 'Долучитися', 'zh-CN': '合作与贡献', 'zh-HK': '合作與貢獻' },
          link: 'https://universal-blue.org/contributing.html',
        },
        {
          slug: 'community',
          label: 'Community',
          translations: { uk: 'Спільнота', 'zh-CN': '社区', 'zh-HK': '社群' },
        },
        {
          label: 'Videos',
          translations: { uk: 'Відео', 'zh-CN': '视频指南' },
          link: 'https://www.youtube.com/playlist?list=PLuiT7cNvThNC956b5rtSPCjwcHe2tKBmY',
        },
        { slug: 'donations', label: 'Donate', translations: { uk: 'Підтримати', 'zh-CN': '赞助', 'zh-HK': '捐款' } },
        {
          label: 'Download',
          translations: { uk: 'Завантажити', 'zh-CN': '下载', 'zh-HK': '下載' },
          link: 'https://bazzite.gg/#image-picker',
        },
      ],
      customCss: ['./src/styles/documentation.css'],
      lastUpdated: true,
      defaultLocale: 'root',
      locales: {
        fr: { label: 'French', lang: 'fr' },
        cs: { label: 'Čeština', lang: 'cs' },
        uk: { label: 'Українська', lang: 'uk' },
        zh_CN: { label: '中文（中国）', lang: 'zh-CN' },
        zh_HK: { label: '中文（香港）', lang: 'zh-HK' },
        root: { label: 'English', lang: 'en' },
      },
    }),
    sitemap({
      i18n: {
        defaultLocale: 'root',
        locales: { fr: 'fr', cs: 'cs', uk: 'uk', zh_CN: 'zh-CN', zh_HK: 'zh-HK', root: 'en' },
      },
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkYoutubeEmbed, remarkImageSizing],
    }),
  },
});
