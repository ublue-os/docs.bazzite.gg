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
        { label: 'Overview', link: '/' },
        { slug: 'General/FAQ', label: 'FAQ' },
        {
          label: 'Installation',
          items: [
            { slug: 'General/Installation_Guide', label: 'Installing Bazzite' },
            { slug: 'General/Installation_Guide/install-guide', label: 'Installation Guide' },
            {
              slug: 'General/Installation_Guide/post-installation',
              label: 'Post-Installation Setup',
            },
            {
              slug: 'General/Installation_Guide/troubleshoot_guide',
              label: 'Installation Troubleshoot Guide',
            },
            {
              slug: 'General/Installation_Guide/legacy-install',
              label: 'Legacy ISO Installation Guide',
            },
            {
              slug: 'General/Installation_Guide/alternate-install-guide',
              label: 'Alternative Installation Method',
            },
          ],
        },
        {
          label: 'General',
          items: [
            { slug: 'General', label: 'General Guides' },
            { slug: 'General/why-choose-bazzite', label: 'Why Choose Bazzite?' },
            { slug: 'General/terms', label: 'Dictionary and Terminology' },
            {
              slug: 'General/Fedora_Atomic_Comparison',
              label: 'Comparison of Bazzite and Fedora Atomic Desktop',
            },
            { slug: 'General/SteamOS_Comparison', label: 'SteamOS Comparison' },
            { slug: 'General/Desktop_Environment_Tweaks', label: 'Desktop Environment Tweaks' },
            { slug: 'General/VPN', label: 'VPN Setup' },
            { slug: 'General/issues_and_resolutions', label: 'Issues & Resolutions' },
            { slug: 'General/reporting_bugs', label: 'Reporting Bugs' },
            { slug: 'General/community-links', label: 'Community Resources' },
            {
              label: 'Security Policy',
              link: 'https://github.com/ublue-os/bazzite/blob/main/SECURITY.md',
            },
            { label: 'License', link: 'https://github.com/ublue-os/bazzite/blob/main/LICENSE' },
            { label: 'Press Kit', link: 'https://github.com/ublue-os/bazzite/tree/main/press_kit' },
            { slug: 'General/uninstalling-bazzite', label: 'Uninstalling Bazzite' },
          ],
        },
        {
          label: 'Gaming',
          items: [
            { slug: 'Gaming', label: 'Gaming Guides' },
            { slug: 'Gaming/gaming-intro', label: 'Introduction to Gaming on Bazzite' },
            {
              slug: 'Gaming/Hardware_compatibility_for_gaming',
              label: 'Hardware Compatibility for Gaming',
            },
            { slug: 'Gaming/Game_Launchers', label: 'Game Launchers' },
            { slug: 'Gaming/Managing_and_modding_games', label: 'Managing & Modding Games' },
            {
              slug: 'Gaming/launch-options-env-variables',
              label: 'Launch Options and Environment Variables',
            },
            { slug: 'Gaming/Common_gaming_issues', label: 'Common Gaming Issues' },
          ],
        },
        {
          label: 'Bazzite-Deck',
          items: [
            { slug: 'Handheld_and_HTPC_edition', label: 'Bazzite-Deck Guides' },
            {
              slug: 'Handheld_and_HTPC_edition/Steam_Gaming_Mode',
              label: 'Bazzite-Deck General Overview',
            },
            {
              slug: 'Handheld_and_HTPC_edition/quirks',
              label: 'Steam Gaming Mode Quirks and Workarounds',
            },
            {
              label: 'Handheld Compatibility',
              items: [
                'Handheld_and_HTPC_edition/Handheld_Wiki',
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/ASUS_ROG_Ally',
                  label: 'ASUS Handhelds',
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Lenovo_Legion_Go',
                  label: 'Lenovo Handhelds',
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/GPD_Handhelds',
                  label: 'GPD Handhelds',
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/OneXPlayer_Handhelds',
                  label: 'OneXPlayer Handhelds',
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Ayn_Handhelds',
                  label: 'Ayn Handhelds',
                },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Ayaneo_Handhelds',
                  label: 'Ayaneo Handhelds',
                },
                { slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Steam_Deck', label: 'Steam Deck' },
                {
                  slug: 'Handheld_and_HTPC_edition/Handheld_Wiki/Other_Handhelds',
                  label: 'Other Handhelds',
                },
              ],
            },
          ],
        },
        {
          label: 'Software',
          items: [
            {
              label: 'Installing and Managing Software',
              items: [
                'Installing_and_Managing_Software',
                {
                  slug: 'Installing_and_Managing_Software/software-intro',
                  label: 'Introduction to Installing Software on Bazzite',
                },
                {
                  slug: 'Installing_and_Managing_Software/Bazzite_Portal',
                  label: 'Bazzite Portal',
                },
                { slug: 'Installing_and_Managing_Software/ujust', label: 'ujust Commands' },
                { slug: 'Installing_and_Managing_Software/Flatpak', label: 'Bazaar App Store' },
                { slug: 'Installing_and_Managing_Software/Homebrew', label: 'Homebrew' },
                {
                  label: 'Containers',
                  items: [
                    'Installing_and_Managing_Software/Containers',
                    { slug: 'Installing_and_Managing_Software/Distrobox', label: 'Distrobox' },
                    { slug: 'Installing_and_Managing_Software/Quadlet', label: 'Quadlet' },
                  ],
                },
                { slug: 'Installing_and_Managing_Software/AppImage', label: 'Appimage' },
                { slug: 'Installing_and_Managing_Software/rpm-ostree', label: 'rpm-ostree' },
                {
                  slug: 'Installing_and_Managing_Software/Waydroid_Setup_Guide',
                  label: 'Waydroid Setup Guide',
                },
              ],
            },
            {
              label: 'Updates, Rollbacks, & Rebasing',
              items: [
                'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing',
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/bazzite_updater',
                  label: 'Bazzite Updater',
                },
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/updating_guide',
                  label: 'Updating Guide',
                },
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/rolling_back_system_updates',
                  label: 'Rolling Back System Updates',
                },
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/rebase_guide',
                  label: 'Rebase Guide',
                },
                {
                  slug: 'Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/bazzite_rollback_helper',
                  label: 'Bazzite Rollback Helper',
                },
              ],
            },
          ],
        },
        {
          label: 'Advanced',
          items: [
            { slug: 'Advanced', label: 'Advanced Guides' },
            { slug: 'Advanced/add-user-to-group', label: 'Adding User to a Group' },
            {
              slug: 'Advanced/Auto-Mounting_Secondary_Drives',
              label: 'Auto-Mounting Secondary Drives',
            },
            { slug: 'Advanced/scopebuddy', label: 'Managing Gamescope Using ScopeBuddy' },
            { slug: 'Advanced/cardwire', label: 'Cardwire' },
            { slug: 'Advanced/custom_resolution', label: 'Custom Resolutions' },
            { slug: 'Advanced/bazzite-cli', label: 'Bazzite Command Line Tools' },
            { slug: 'Advanced/looking-glass', label: 'Using Looking-Glass' },
            { slug: 'Advanced/Best_Shell_Practices', label: 'Best Shell Practices' },
            { slug: 'Advanced/rescue-and-emergency-mode', label: 'Booting to Rescue Mode' },
            {
              slug: 'Advanced/Reset_Forgotten_User_Password',
              label: 'Reset Forgotten User Password',
            },
            { slug: 'Advanced/swapfile', label: 'Using Swap for Additional Memory or Hibernation' },
            { slug: 'Advanced/plymouth_init', label: 'Show Detailed Init Logs During Boot' },
            { slug: 'Advanced/Punktfunk', label: 'Setting up Punktfunk on Bazzite' },
            { slug: 'Advanced/sunshine', label: 'Setting up Sunshine on Bazzite' },
            { slug: 'Advanced/trim-on-luks', label: 'Enabling TRIM on LUKS-Encrypted Drives' },
            { slug: 'Advanced/dracut-and-initramfs', label: 'How to Modify Initramfs and Dracut' },
            { slug: 'Advanced/creating_custom_image', label: 'Creating A Custom Bazzite Image' },
          ],
        },
        { label: 'Bazzite-DX', link: 'https://dev.bazzite.gg' },
        { label: 'Contribute', link: 'https://universal-blue.org/contributing.html' },
        { slug: 'community', label: 'Community' },
        {
          label: 'Videos',
          link: 'https://www.youtube.com/playlist?list=PLuiT7cNvThNC956b5rtSPCjwcHe2tKBmY',
        },
        { slug: 'donations', label: 'Donate' },
        { label: 'Download', link: 'https://bazzite.gg/#image-picker' },
      ],
      customCss: ['./src/styles/documentation.css'],
      lastUpdated: true,
      defaultLocale: 'root',
      locales: {
        fr: { label: 'French', lang: 'fr' },
        cs: { label: 'Čeština', lang: 'cs' },
        uk: { label: 'Українська', lang: 'uk' },
        zh_HK: { label: '中文（香港）', lang: 'zh-HK' },
        root: { label: 'English', lang: 'en' },
      },
    }),
    sitemap({
      i18n: {
        defaultLocale: 'root',
        locales: { fr: 'fr', cs: 'cs', uk: 'uk', zh_HK: 'zh-HK', root: 'en' },
      },
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkYoutubeEmbed, remarkImageSizing],
    }),
  },
});
