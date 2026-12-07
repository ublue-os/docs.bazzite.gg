---
title: Waydroid Setup Guide
---

# Waydroid Setup Guide

## What is Waydroid?

![Google Play Store|650x500](../img/Google_Play_Store.jpeg)
    
![Waydroid](../img/Waydroid.jpeg)

[Waydroid](https://waydro.id/) is an Android container that runs on Linux. Bazzite users can run Android applications using this method.

## First Time Setup

Open a host terminal and **enter this command to set up Waydroid**:

```bash
ujust configure-waydroid
```

### Initialize Waydroid

Waydroid requires users to initialize it for the first time which can be done by selecting:

```bash
Initialize Waydroid
```

Make sure this worked by entering this **command**:

```bash
/usr/bin/waydroid-launcher
```

This will launch Waydroid for the first time.

### Configure Waydroid

> Customize your Waydroid container

#### Part 1: Stop Waydroid Session

Waydroid needs to stop running to configure properly.

Open a host terminal and enter this **command**:

```command
waydroid session stop
```

#### Part 2: Configuration

Open a host terminal and enter this **command**:

```
ujust configure-waydroid
```

Selecting `Configure Waydroid` will allow users to install additional Android tweaks with the [Waydroid Extras Scripts.](https://github.com/casualsnek/waydroid_script#waydroid-extras-script)

1. Select Android version you have installed. To find installed Android version, start Waydroid, open Settings app then go to "About This Phone". Your Android version will be 11 or 13.
2. Select items to install

##### Available Waydroid Extras:

- [**GApps**](https://github.com/opengapps/opengapps/wiki/FAQ) (Default Android applications including the **Google Play Store**) or [microG](https://microg.org/) (Free alternatives to Google applications)

- **ARM Translation** (**_libndk_** or **_libhoudini_**)
  - _libhoudini_ offers better overall compatibility compared to _libndk_.
  - Some games may run on only one of _libhoudini_ or _libndk_.  On Android 11, _libhoudini_ will run significantly slower than _libndk_ if you have AMD CPU.
  - **Do not install both of them at the same time. If you need to switch, uninstall your current translation layer before installing a new one.**

- [**Magisk**](https://github.com/topjohnwu/Magisk) (Android power user suite)

- [**Logitech Smartdock Support**](https://support.logi.com/hc/en-us/articles/360023201574-What-is-SmartDock) (SmartDock hardware support)

- [**F-Droid Privileged Extension**](https://f-droid.org/packages/org.fdroid.fdroid.privileged/) (Proper [F-Droid](https://f-droid.org/en/packages/) support)

- [**`widevine`**](https://widevine.com/) (Support for video streaming DRM)

### Get Google Device ID to Get Certified (**GApps**)

![Waydroid_DeviceID|690x182](../img/Waydroid_DeviceID.png)

1. Launch Waydroid
   (**Waydroid must be running**)

2. After selecting your current Android version, select `Get Google Device ID to Get Certified` especially if you plan to use the Google Play Store (**GApps**).

3. Follow the instructions in the terminal output.

After verification has happened, it will usually take a while before your device is Google Play certified.

## Add as a Non-Steam Shortcut

> This is useful for [Bazzite images that use Steam Gaming Mode.](../Handheld_and_HTPC_edition/Steam_Gaming_Mode.md)

Make sure to add `/usr/bin/waydroid-launcher` to Steam as a non-Steam game for Waydroid to work properly in Steam Gaming Mode.

![Waydroid Launcher add to steam|960x540](../img/waydroid_launcher_add_to_steam.jpg)

### Enable Multi-Touch Support

To use multi-touch gestures in Waydroid while running under Steam Gaming Mode, you need to enable "Touchscreen Native Support" in Steam's controller settings:

1. Within your Waydroid shortcut, go to **Controller Settings**.
2. Go to **Edit Layout** > **Action Sets** > **Default**.
3. Select **Add Always-On command**.
4. Under **System**, select the **Touchscreen Native Support** command.

![Waydroid Launcher Steam Multi-Touch|640x400](../img/waydroid_launcher_steam_multitouch.jpg)

<hr>

## Waydroid Tips & Tricks

This section is dedicated to more specific operations and issues within Waydroid running on Bazzite.

### Waydroid Helper application

![Waydroid_Helper|400x400](../img/Waydroid_Helper.png)

[waydroid-helper](https://github.com/waydroid-helper/waydroid-helper) is a GUI app that enables more advanced configuration and control over your waydroid installations.

To install it, run the following `ujust` command:

```bash
ujust configure-waydroid helper
```

You can alternatively go directly to their [releases](https://github.com/waydroid-helper/waydroid-helper/releases) and install the latest AppImage via Gear Lever.

### Disable Inputs to Waydroid When Unfocused

Waydroid has an [issue](https://github.com/waydroid/waydroid/issues/135) where it will register inputs from controllers, keyboards, and other input devices even when the window is not focused.

Disable this functionality:

!!! note

    Waydroid must be running!

In a host terminal, **run this command**:

```command
waydroid prop set persist.waydroid.uevent false
```

If you ever want to undo this change, run the same steps but set `true` instead of `false` with the same command.

### Mouse Clicks to Touch Input

Some applications do not expect mouse clicks and only respond to touchscreen taps.

!!! note

    Waydroid must be running!

You can use this command in a host terminal to enable this per-application:

```command
waydroid prop set persist.waydroid.fake_touch "PACKAGE_NAME_HERE"
```

!!! note

    Package names are usually in the format of "com.example.appname".
    You can find the package name for the application at the bottom of the "App info" page in the Settings app.

    Wildcards are also supported, so "com.rovio.*" would apply to all games by Rovio.

    An example for the app "Fate/Grand Order" would be:
    `waydroid prop set persist.waydroid.fake_touch "com.aniplex.fategrandorder.en"`

The application inside of Waydroid needs to be restarted for the changes to take effect.

!!! warning

    Only set specific applications with this command!
    Setting this globally to the system using a wildcard can cause irregular behavior with the mouse cursor.

To revert these changes, use the following command in a host terminal:

```command
waydroid prop set persist.waydroid.fake_touch ""
```

### Resolution & Density Options

This is intended for users who have issues with Waydroid's resolution, scaling, or running Waydroid nested. This is **optional**.

Open a host terminal and enter the following **commands**:

```bash
sudoedit /etc/default/waydroid-launcher
```

```bash
sudoedit /etc/default/steamos-nested-desktop
```

Save the text files when done.

### Waydroid Hybrid Graphics Fix

This is only intended for users who have multiple GPUs in their hardware who experience graphical corruptions in Waydroid.

**Enter in a host terminal**:

```
ujust configure-waydroid
```

Then `Select GPU for Waydroid` which will give the option on what GPU to utilize for Waydroid to fix graphical corruptions.

!!! warning "This does not apply to NVIDIA images"

    On Bazzite's NVIDIA images this option leaves Waydroid on a black screen: it only rebinds one GPU render node inside the container and never configures the `waydroid-nvidia` graphics stack. Current images hide it there. The GPU selector in `waydroid-helper` (a separate app the Waydroid recipe can install) writes the same `drm_device` key in `waydroid.cfg`, so it breaks the stack the same way. Use [NVIDIA GPUs](#nvidia-gpus) instead — and if you already ran either, restore the state with `sudo waydroid upgrade -o` followed by `sudo waydroid-nvidia-setup`.

### NVIDIA GPUs

Bazzite's NVIDIA images ship `waydroid-nvidia` instead of stock Waydroid. It replaces the graphics stack so Android renders on the NVIDIA GPU and, from `waydroid-nvidia` 0.2.0, it has three driver modes.

!!! note "Package version"

    The three modes and the `--mode` / `-s` / `--restore-official-vendor` options were added in `waydroid-nvidia` **0.2.0**. Bazzite 45 images ship **0.1.2** from Terra's `terra-extras` repository: one graphics stack (Venus + ANGLE), and a setup that accepts only `--refresh <hz>` — `--mode` there fails with `unknown argument: --mode`. Check yours with `rpm -q waydroid-nvidia`.

**On `waydroid-nvidia` 0.1.2 (what Bazzite 45 ships today)**

```bash
sudo systemctl stop waydroid-container
sudo waydroid init -s GAPPS   # skip if Waydroid is already initialized; drop -s for VANILLA
sudo waydroid-nvidia-setup    # add --refresh <hz> if the display refresh rate is wrong
waydroid session start
```

Newer images run that setup for you during `ujust configure-waydroid` → `Initialize Waydroid`; if yours does not, run `sudo waydroid-nvidia-setup` once after initializing. Re-run it whenever `waydroid-nvidia` itself updates: the upgrade from 0.1.2 to 0.2.0+ switches the driver mode and the vendor image, and Waydroid refuses to start until the setup runs again.

!!! warning "0.1.2 cannot render on cards that need the closed driver module"

    There is no mode selector in 0.1.2: the setup always installs the Venus stack, which needs NVIDIA's **open kernel modules** and driver **595.71+**. With the closed module it gets no DMA-BUF support and cannot present a single frame, and the 595 floor is above the last branch that supports older cards — 580 for Maxwell (GTX 750 / 900), Pascal (GTX 10) and Volta. So those cards end in a SurfaceFlinger black-screen loop, re-running `waydroid init` does not change that, and Bazzite's closed-module images (`bazzite-nvidia`, `bazzite-gnome-nvidia`) install this package too. The modes that work with the closed module (`nvidia-prolapse`, `glibc-shim`) need `waydroid-nvidia` 0.2.0 or newer.

Pick a mode on 0.2.0 and newer:

| Mode | How it works | When to use |
| :--- | :--- | :--- |
| `nvidia-prolapse` (default) | Mesa's NVK Vulkan driver runs **inside** Android and talks to the kernel module directly | almost always |
| `glibc-shim` | your host's own NVIDIA driver runs inside Android through compatibility libraries | when the default mode misbehaves |
| `venus` | Android's Vulkan calls go over a unix socket to a renderer on the host | older installs, and hosts where the other modes fail |

Pick one with:

```bash
sudo waydroid-nvidia-setup --mode nvidia-prolapse
```

Add `-s GAPPS` on the first setup if you want the Google apps image:

```bash
sudo waydroid-nvidia-setup --mode nvidia-prolapse -s GAPPS
```

!!! note "Open kernel modules"

    Only `venus` needs NVIDIA's **open kernel modules** — with the closed module it has no DMA-BUF support and cannot present a frame. The `bazzite-nvidia-open` images ship the open modules; `nvidia-prolapse` and `glibc-shim` also run on the closed module (upstream tests both on the closed 580), and `glibc-shim` is the mode for a host whose own driver is NVIDIA's proprietary 550+ stack. NVIDIA stopped shipping the closed module for Turing and newer from driver 615.

!!! warning "Run the setup with the container stopped"

    If `waydroid-container` is running, its `vendor.img` is already loop-mounted and the setup fails with `wrong fs type, bad option, bad superblock on /dev/loop*`. Stop it first:

    ```bash
    sudo systemctl stop waydroid-container
    sudo waydroid-nvidia-setup --mode nvidia-prolapse
    ```

!!! warning "The vendor image is tied to the kernel module"

    The image installed by the setup is gated on the NVIDIA kernel module it ran on. After a kernel or driver update the container **refuses to start** until the setup runs again. Symptom, in the journal:

    ```
    NVIDIA driver mode nvidia-prolapse: install record ... is invalid
    ```

    Running `sudo waydroid-nvidia-setup --mode nvidia-prolapse` again is the fix. If the new driver version is not in the release's supported range, wait for an update rather than forcing it.

!!! tip "Hybrid laptops with the desktop on the NVIDIA GPU"

    In `venus` mode the render server offers every Vulkan device on the host to Android, and Android's UI toolkit always picks the **first** one. When the integrated GPU comes first, every window fails to import its buffer and Waydroid shows nothing. Pin the render server to NVIDIA:

    ```bash
    mkdir -p ~/.config/systemd/user/wd-venus.service.d
    cat > ~/.config/systemd/user/wd-venus.service.d/20-nvidia-only.conf <<'EOF'
    [Service]
    Environment=VK_ICD_FILENAMES=/usr/share/vulkan/icd.d/nvidia_icd.x86_64.json
    EOF
    systemctl --user daemon-reload
    systemctl --user restart wd-venus
    ```

    Use the exact file name (`nvidia_icd.x86_64.json`); a wrong path leaves the render server with no driver and it restart-loops. `nvidia-prolapse` is not affected by this, but every host that runs `venus` needs it — including 0.1.2, where `venus` is the only mode.

!!! note "Android versions"

    The official Waydroid images are still Android 13. Newer Android versions come from community builds and are outside what the setup above supports.

### Reset Waydroid


!!! warning

    You will lose all of your Waydroid data.

If you experience issues or want a fresh Waydroid container, then select `Reset Waydroid` after **entering**:

```
ujust configure-waydroid
```
