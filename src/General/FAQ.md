---
title: Frequently Asked Questions
---

# Frequently Asked Questions (FAQ)

Considering Bazzite or getting started with Linux for the first time? We've put together answers to some common questions, along with answers to more specific questions that may come up once you're using Bazzite.

If you're still deciding whether Bazzite is right for you, start with [Why Choose Bazzite?](why-choose-bazzite.md).

## Getting to Know Bazzite

### Who is Bazzite for?

Bazzite is a community-built Linux operating system designed for gaming and everyday use. We aim to give you a PC that's ready to game after installation without requiring a lot of ongoing system maintenance.

Bazzite is a good fit if you're looking for:

- An everyday desktop or laptop operating system with gaming software and drivers already included.
- A controller-friendly experience for your living room gaming PC.
- A console-like experience on supported handheld gaming PCs, including the Steam Deck.
- An operating system that gives you room to customize and experiment, with the ability to roll back system updates.

### Can I use Bazzite as my everyday operating system?

Yes! A gaming PC is still a PC. Bazzite includes a complete desktop environment and an app store where you can find web browsers, office applications, creative tools, and more.

Before switching, check that the applications, games, and peripherals you rely on work on Linux. Some Windows applications may require an alternative or a compatibility layer, and some may not work at all.

### Do I need to know how to use the terminal?

No. You can install applications, update your system, and configure many optional features using graphical tools like the [Bazaar app store](../Installing_and_Managing_Software/Flatpak.md), [Bazzite Updater](../Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/bazzite_updater.md), and [Bazzite Portal](../Installing_and_Managing_Software/Bazzite_Portal.md).

The terminal is useful for advanced configuration and troubleshooting, but you don't need to learn it before getting started.

### How is Bazzite different from SteamOS?

Bazzite and SteamOS share many of the same gaming technologies, including Proton and Gamescope, but Bazzite is not based on SteamOS. We build on Fedora Atomic Desktop through Universal Blue, with our own hardware integrations, software management, and system recovery tools.

Even if SteamOS supports your hardware, you may prefer Bazzite's desktop options, software installation methods, or the flexibility of its image-based architecture.

See our [SteamOS comparison](SteamOS_Comparison.md) for more details.

### How is Bazzite different from a traditional Linux distribution?

On many Linux distributions, you install and update individual system packages yourself. Bazzite delivers a prepared operating system image with drivers, gaming software, and system configuration already taken care of.

You can still install additional software and customize your PC. The main difference is how we manage the base operating system and give you a way back if an update causes problems.

## Gaming

### Will my Windows games work on Bazzite?

Many Windows games work on Bazzite thanks to [Proton](https://github.com/ValveSoftware/Proton), a compatibility layer developed by Valve and available through Steam.

For games outside Steam, Bazzite includes Lutris. Additional launchers, including Heroic and Faugus, are available through Bazaar.

Not every game works on Linux. Some multiplayer games use anti-cheat systems that are incompatible with Linux or haven't been enabled for Linux by the game's developer.

[ProtonDB](https://www.protondb.com/) and [Are We Anti-Cheat Yet?](https://areweanticheatyet.com/) are useful community resources for checking compatibility before switching.

See our [introduction to gaming on Bazzite](../Gaming/gaming-intro.md) and [game launcher guide](../Gaming/Game_Launchers.md) for more information.

### Will my games run faster on Bazzite?

It depends on your hardware, the game, and the software involved. Some games perform better on Linux, others perform similarly, and some perform better on Windows.

We aim to provide a well-configured, up-to-date gaming experience, but no operating system is going to be faster in every game.

### Will switching between Bazzite and SteamOS fix my gaming issues?

Sometimes, but not always. Both operating systems rely on many of the same technologies, so an issue with Proton, Gamescope, or graphics drivers may affect both.

Differences in software versions, patches, and hardware-specific configuration can also mean an issue occurs on one operating system but not the other. If you're experiencing a problem, check our [common gaming issues](../Gaming/Common_gaming_issues.md) or let us know so we can help identify where it's coming from.

### Am I able to use Frame Generation technologies such as AFMF and FSR-FG?

Yes, frame generation is available in compatible games, but support depends on your GPU, the game, and the technology being used.

- Game-integrated FSR frame generation is different from AMD Fluid Motion Frames (AFMF). The open-source drivers do not provide a direct equivalent to AFMF.
- Some game mods and [Decky plugins](https://github.com/xXJSONDeruloXx/Decky-Framegen) provide additional frame generation options.
- Compatible FSR 3.1 or newer games can use the FSR 4.1.1 upgrade provided by [Proton-CachyOS 11.0-20260702](https://github.com/CachyOS/proton-cachyos/releases/tag/cachyos-11.0-20260702-slr) and compatible derivatives, subject to GPU support and configuration. Bazzite Portal also provides an FSR-MLFG workaround toggle for RDNA 3 GPUs.
- If you own [Lossless Scaling on Steam](https://store.steampowered.com/app/993090/Lossless_Scaling/), you can install its community-developed LSFG Vulkan layer through the corresponding entry in Bazzite Portal.

These options have different hardware and game requirements. Frame generation support in one game does not guarantee support in another.

## Hardware and Installation

### Will Bazzite work on my computer?

Bazzite supports a wide range of desktop PCs, laptops, and handhelds with AMD, Intel, and NVIDIA graphics hardware. Individual features and peripheral compatibility vary by device, especially on older hardware.

Steam Gaming Mode has additional graphics requirements and may have limitations on Intel and NVIDIA hardware.

Check the [hardware compatibility guide](../Gaming/Hardware_compatibility_for_gaming.md) and, if you're using a handheld, the [handheld compatibility guides](../Handheld_and_HTPC_edition/Handheld_Wiki/index.md) before installing.

### What Bazzite image do I use?

The easiest way to choose is to use the [image picker on our website](https://bazzite.gg/#image-picker). It will recommend an image based on your hardware, your preferred desktop environment (KDE Plasma or GNOME), and whether Steam Gaming Mode is available for your configuration.

Bazzite has three main editions:

#### 1. Desktop Edition

Choose this edition if you primarily use your PC with a keyboard and mouse. Steam, gaming utilities, and Flathub applications are available without having to set up your gaming environment from scratch. The desktop edition uses Fedora Atomic Desktop (Kinoite or Silverblue) as its foundation and supports automatic background updates. System updates take effect after a reboot.

!!! note

    The standard desktop images do not include Steam Gaming Mode. You can still use Steam's Big Picture Mode on these images.

#### [2. Handheld Edition (Bazzite-Deck)](../Handheld_and_HTPC_edition/Steam_Gaming_Mode.md)

Choose this edition for a supported handheld or controller-oriented living room setup. It starts in Steam Gaming Mode, with a complete desktop session available through Desktop Mode. You can check for and install updates from Gaming Mode, with operating system updates taking effect after a restart.

#### [3. Bazzite-DX (Developer eXperience Edition)](https://dev.bazzite.gg/)

Bazzite-DX is designed for software development. Rather than downloading a separate installation ISO, you switch to a DX image from an existing Bazzite installation using a process called [rebasing](../Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/rebase_guide.md).

##### Bazzite Image Chart Example

!!! note

    This chart is not exhaustive. Use the website's image picker to choose the appropriate image for your device. Steam Gaming Mode support and feature availability depend on the GPU and hardware configuration.

To check the image currently installed on your system, open a terminal and run:

```bash
rpm-ostree status
```

Official Bazzite images use the `ostree-image-signed:docker://ghcr.io/ublue-os/` image reference prefix. The image name follows that prefix.

| Image Name | Desktop Environment | Steam Gaming Mode | Hardware | Edition |
|---|---|---|---|---|
| `bazzite` | KDE Plasma | No | AMD/Intel GPUs | Desktop |
| `bazzite-nvidia` | KDE Plasma | No | Legacy NVIDIA GPUs | Desktop |
| `bazzite-nvidia-open` | KDE Plasma | No | Newer NVIDIA GPUs | Desktop |
| `bazzite-gnome` | GNOME | No | AMD/Intel GPUs | Desktop |
| `bazzite-gnome-nvidia` | GNOME | No | Legacy NVIDIA GPUs | Desktop |
| `bazzite-gnome-nvidia-open` | GNOME | No | Newer NVIDIA GPUs | Desktop |
| `bazzite-deck` | KDE Plasma | Yes | AMD/Intel Arc GPUs | Handheld/HTPC |
| `bazzite-deck-nvidia` | KDE Plasma | Yes | Newer NVIDIA GPUs | Handheld/HTPC |
| `bazzite-deck-nvidia-gnome` | GNOME | Yes | Newer NVIDIA GPUs | Handheld/HTPC |
| `bazzite-deck-gnome` | GNOME | Yes | AMD/Intel Arc GPUs | Handheld/HTPC |

### Are AMD and Intel graphics card drivers pre-installed?

**Yes.** The Linux kernel and Mesa provide the graphics drivers for supported AMD and Intel GPUs. They're included in Bazzite and updated with the operating system, so there's no need to download a separate graphics driver installer.

We ship the kernel, graphics drivers, and supporting software together as part of the system image. Changing individual kernel or driver versions is not a normal supported workflow on the standard images. If a driver update causes problems, you can [roll back to a previous system version](../Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/rolling_back_system_updates.md).

#### Are Nvidia graphics card drivers pre-installed?

**Yes, on the NVIDIA images.** The drivers are updated with the operating system. You do not need to install or update them separately.

- Legacy (`-nvidia`) images are intended for supported Maxwell, Pascal, and Volta cards, including the GTX 900 and 10 series, GTX 745, GTX 750 and 750 Ti, and Titan V.
- Modern (`-nvidia-open`) images are intended for Turing and newer cards, including the GTX 16 series and RTX cards.

The [image picker](https://bazzite.gg/#image-picker) is the best starting point for choosing the correct image.

!!! note

    If individual applications have NVIDIA graphics issues, check that you are using the [correct image](#bazzite-image-chart-example) and that your [Flatpak graphics runtimes are up to date](issues_and_resolutions.md#flatpak-apps-have-no-hardware-acceleration-on-nvidia).

##### Will support for much older Nvidia graphics cards be added?

There are no current plans to add proprietary driver support for Kepler and older GPUs (including most GTX 700 series cards and earlier), which are no longer supported by current NVIDIA driver branches.

You may be able to use the open-source `nouveau` driver on a standard image, but older cards can have significant performance and stability limitations, including limited clock-speed control. Installing an old proprietary driver manually is not a supported solution on Bazzite.

!!! info

    NVIDIA introduced initial Wayland support in the 495 driver series, while Kepler support ended with the 470 series. Bazzite does not ship a legacy X11 desktop session. If your graphics hardware requires an X11 session or legacy graphics drivers that Bazzite does not provide, a distribution that still supports your hardware may be a better fit.

#### What if I change hardware?

Most hardware changes do not require any special action in Bazzite. If you switch to or from an NVIDIA GPU, or to a GPU that requires a different NVIDIA driver image, you may need to switch images to get the correct drivers.

The [Bazzite Rollback Helper](../Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/bazzite_rollback_helper.md) can help you switch to the appropriate image without reinstalling.

### Can I keep Windows installed alongside Bazzite?

Yes! This is called dual-booting. Both operating systems are installed, and you choose which one to start.

On compatible hardware, Bazzite supports Secure Boot after enrolling the Universal Blue signing key, so you can keep Secure Boot enabled for Windows games that require it.

Before installing, back up your important files and follow the [dual-boot instructions](Installation_Guide/install-guide.md#dual-booting-windows) and [Secure Boot instructions](Installation_Guide/install-guide.md#secure-boot). A separate drive is recommended when possible.

### Can I use my existing Windows game library?

Using an NTFS-formatted Windows game library with Proton or Wine is **unsupported on Bazzite** and can cause compatibility issues or data loss. The same applies to FAT32 and exFAT for Linux game libraries.

We recommend Btrfs or ext4 for drives used for gaming on Bazzite. See the [storage filesystem guidance](../Gaming/Hardware_compatibility_for_gaming.md#storage-filesystems) before preparing your drives.

!!! warning

    Reformatting a drive erases its contents. Back up any files you want to keep before making changes to your storage.

### Does Bazzite support CSM/Legacy Boot?

No. Bazzite requires UEFI boot and GPT-partitioned installation drives. If the installer detects legacy boot mode, it will display instructions for disabling CSM in your firmware settings.

![CSM notification](../img/csm.webp)

See the [minimum system requirements](../Gaming/Hardware_compatibility_for_gaming.md#minimum-system-requirements).

### Can I protect my files with disk encryption?

Yes. Bazzite supports LUKS disk encryption, which serves a similar purpose to BitLocker on Windows. If your laptop or handheld is lost or stolen, encryption helps protect the data stored on the drive from unauthorized access.

Disk encryption is optional and can be configured during installation. TPM-assisted unlocking is also supported on compatible configurations. Bazzite includes SELinux, which provides additional system security, and supports Secure Boot with the appropriate signing key enrolled.

Keep your encryption passphrase somewhere safe. You may need a physical keyboard to enter it at boot. See the [disk encryption instructions](Installation_Guide/install-guide.md#disk-encryption).

## Updates, Software, and Customization

### Is Bazzite immutable?

We prefer to describe Bazzite as an **atomic, image-based operating system**. Calling it immutable describes the protection of some of its system files, but doesn't tell you much about what the architecture makes possible.

The core operating system files are read-only during normal use. You can still install applications, change your settings, and manage your personal files. For more advanced customization, you can layer system packages or create a custom image.

Atomic updates prepare a complete new system deployment before you switch to it. If something goes wrong, you have a way back to your previous deployment. Our image-based architecture also enables pinning working versions, switching compatible images, and building your own version of Bazzite.

### Why does Bazzite use Fedora Atomic Desktop? { id="steamos-is-based-on-arch-linux-so-why-use-fedora-atomic-desktop" }

Fedora gives us an up-to-date Linux foundation, while Fedora Atomic Desktop and Universal Blue provide the technology we use to build and deliver Bazzite as a [bootable container image](https://containers.github.io/bootable/).

Rather than making you configure and maintain the operating system one package at a time, we build a complete system image with drivers, gaming software, and configuration included. This also lets us maintain multiple images for different hardware and desktop environments using shared infrastructure.

Bazzite and SteamOS follow different release schedules regardless of their underlying distributions. Bazzite brings new driver and kernel improvements to its users as part of system releases, rather than expecting users to maintain those components themselves.

#### What are the advantages to using Fedora Atomic Desktop as a base?

- System updates are prepared separately from the running operating system, reducing the risk of an interrupted update leaving the system unusable.
- A previous deployment remains available for recovery, and you can pin working deployments for later use.
- Major Fedora version upgrades use the same image-based approach as regular system updates.
- Applications can be installed in separate environments without requiring changes to the base operating system.
- Shared build tooling makes system images easier to reproduce, maintain, and extend.

Learn more about [Universal Blue](https://universal-blue.org/) or see our [comparison of Bazzite and Fedora Atomic Desktop](Fedora_Atomic_Comparison.md).

### Can I install software outside the Bazaar app store?

Yes! Bazaar is the recommended place to start for most desktop applications, but there are other ways to install software:

- [Bazzite Portal](../Installing_and_Managing_Software/Bazzite_Portal.md) for optional features and a selection of additional software.
- [Homebrew](../Installing_and_Managing_Software/Homebrew.md) for command-line applications and utilities.
- [Distrobox](../Installing_and_Managing_Software/Distrobox.md) for packages from other Linux distributions.
- [AppImage](../Installing_and_Managing_Software/AppImage.md) for portable applications from trusted sources.
- [`rpm-ostree` package layering](../Installing_and_Managing_Software/rpm-ostree.md) for software that needs to be installed at the system level.

Homebrew and Distrobox are included out of the box. Some software requires a different installation approach on Bazzite than on a traditional Linux distribution. Package layering should be used as a last resort, since it can introduce additional maintenance requirements.

Our [software installation guide](../Installing_and_Managing_Software/software-intro.md) will help you find the best approach for the software you need.

### What happens if an update causes problems?

You can return to a previous system version using Bazzite Updater, the boot menu, or command-line rollback tools.

You can also pin a working deployment to keep it available and access historical Bazzite images from the past 90 days.

Rolling back the operating system does not roll back your personal files or game library. It also does not undo every change to user applications and settings, so it is not a replacement for regular backups.

See the [rollback guide](../Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/rolling_back_system_updates.md) and [Bazzite Rollback Helper](../Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/bazzite_rollback_helper.md).

### What is a custom Bazzite image?

Think of it as your own version of Bazzite. Universal Blue provides tools and templates for building operating system images using Bazzite as a starting point.

You can define additional system packages, drivers, and configuration in your custom image, then rebuild it as Bazzite receives updates. You can also share your image with others and use it on compatible computers.

Most users will never need to do this. It's an option for people who want to customize their operating system beyond what the standard images provide. You are responsible for maintaining the changes in your custom image.

See our [custom image guide](../Advanced/creating_custom_image.md).

### Can I switch to a different desktop environment on my current installation?

For example, switching from KDE Plasma to GNOME or vice versa.

We don't recommend switching desktop environments by rebasing because existing configuration files can conflict with the new desktop and leave your installation broken.

You can try [Mending Wall](https://flathub.org/en/apps/org.indii.mendingwall) to help manage conflicting configuration files at your own risk. Our recommended approach is to back up your personal files and reinstall with the desktop environment you want.

### Am I able to install _this_ desktop environment or _that_ window manager?

If you'd like to use a desktop environment or standalone window manager outside of our standard offerings, you can [build a custom image based on Bazzite](../Advanced/creating_custom_image.md) with the changes you need.

### Can I theme my GRUB/bootloader?

!!! note

    Bazzite hides the GRUB menu by default.

GRUB theming is unsupported and can prevent the system from starting. If you've customized your bootloader, remove those changes before reporting boot-related issues.

### Can I change the hostname of my device?

Yes. Open the terminal and run the following command, replacing `<hostname>` with the name you want:

```bash
hostnamectl hostname <hostname>
```

!!! note

    Keep hostnames under 20 characters due to a Distrobox limitation.

## Troubleshooting

### `error: System transaction in progress` shows up when updating the system manually

![System transaction in progress](../img/system-transaction-in-progress.png)

On the [Desktop Edition](#1-desktop-edition), this can mean an automatic update is already running in the background. Let the current transaction finish before attempting another update.

If the message persists when no update appears to be running, check the [updating guide](../Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/updating_guide.md).

### Windows games claim that my graphic drivers are outdated, how do I update them?

![Graphics driver warning](../img/gpu_driver_warning.png)

Windows games running through a compatibility layer may interpret Linux driver version numbers incorrectly. This can result in an outdated driver warning even when your drivers are current.

You can generally ignore this type of warning if your Bazzite system is up to date and the game works normally. If you have actual graphics issues or the game will not start, check for system updates and consult the [common gaming issues guide](../Gaming/Common_gaming_issues.md).

See [how graphics drivers are updated](#are-amd-and-intel-graphics-card-drivers-pre-installed).

### I installed Windows but Bazzite won't boot { id="windows-bootloader-override" }

Windows installation can change the default UEFI boot entry or overwrite Bazzite's bootloader. First check whether Bazzite is still available in your firmware's boot menu.

If the bootloader needs to be restored, write the Bazzite Live ISO to a USB drive, boot from it, and launch the **Bazzite Bootloader Restoration Tool**.

See the [installation troubleshooting guide](Installation_Guide/troubleshoot_guide.md) for more information.

### What is the `:0` and `:1` in the GRUB menu at boot?

These are system deployments. They allow you to choose which installed version of the operating system to start.

- `:0` is normally the newest/default deployment.
- `:1` is normally the previous deployment.

Pinned deployments can also appear as additional entries, such as `:2` or `:3`. The index can change as deployments are updated or reordered.

Selecting an older deployment in GRUB lets you boot into it. To make the older deployment the default for future boots, follow the [rollback guide](../Installing_and_Managing_Software/Updates_Rollbacks_and_Rebasing/rolling_back_system_updates.md).

## Community and Project

### Who provides support for Bazzite?

Bazzite is a community-maintained project, not a commercial support service. Our documentation, community members, contributors, and developers are all resources when you need help.

You can find ways to reach us on the [community page](../community.md). We work together to investigate problems, but we cannot guarantee individual fixes or response times.

### I have questions or concerns that cannot be answered in the documentation

Start by searching the documentation and checking our [known issues and resolutions](issues_and_resolutions.md). If you still need help, reach out to the community.

Found a bug? We want to hear about it! Check our [bug reporting guide](reporting_bugs.md) before opening an issue on the [Bazzite issue tracker](https://github.com/ublue-os/bazzite/issues). Details about your hardware, relevant logs, and steps to reproduce a problem help us investigate it.

Some issues originate in projects outside Bazzite, including graphics drivers and game compatibility software. We may need to direct you to the appropriate upstream project so that the people responsible for that software can investigate.

### Can I contribute even if I'm not a developer?

Absolutely! Testing upcoming releases, reporting bugs, improving documentation, translating guides, and helping other users are all meaningful contributions.

You can follow our work on [GitHub](https://github.com/ublue-os/bazzite), join the [community](../community.md), or learn more about [contributing to Universal Blue](https://universal-blue.org/contributing.html).

### Why is it called Bazzite?

[Fedora Atomic Desktops](https://fedoraproject.org/atomic-desktops/) originally drew their names from [minerals](https://fedoraproject.org/atomic-desktops/kinoite/). Bazzite is a lightweight, strong mineral, and its blue color fits right in with [Universal Blue](https://universal-blue.org/).

### I want Bazzite on a device where video games are not a priority

Bazzite works well as an everyday operating system, but you may also want to check out two other projects from Universal Blue that share much of the same technology without Bazzite's gaming focus:

- [**Aurora**](https://getaurora.dev/) for a KDE Plasma desktop experience.
- [**Bluefin**](https://projectbluefin.io/) for a GNOME desktop experience.

Both can run games, but include fewer gaming-specific tools out of the box. All three projects share infrastructure, development work, and contributors through Universal Blue.
