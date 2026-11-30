---
title: Setting up Punktfunk on Bazzite
---

## What is Punktfunk?

[Punktfunk](https://punktfunk.unom.io/) is an open-source, self-hosted game and desktop streaming solution that allows you to stream from your PC to other devices with low latency.

Features include:

- Support for both Desktop Mode and Steam Gaming Mode.
- Virtual displays that match the client's resolution and refresh rate.
- Hardware-accelerated encoding and HDR streaming on supported configurations.
- Pyrowave, AV1, HEVC, and H.264 support.
- Native clients for PCs, handhelds, mobile devices, and supported smart TVs.
- Advanced controller support, including gyro, touchpads, and haptic feedback on supported controllers.
- A web console for managing games, devices, settings, and plugins.
- Optional Moonlight compatibility through GameStream.

## Installing Punktfunk

Punktfunk's host is installed on Bazzite as a systemd system extension (sysext), without requiring RPM layering.

=== "Bazzite Portal (Recommended)"

    1. Open [Bazzite Portal](/Installing_and_Managing_Software/Bazzite_Portal.md) from Desktop Mode.
    2. Select **Punktfunk** and follow the guided installer.

=== "ujust"

    Open a terminal in Desktop Mode and run:

    ```bash
    ujust install-punktfunk
    ```

    Follow the guided installer to complete the setup.

=== "Upstream Installer"

    Alternatively, run Punktfunk's guided installer directly:

    ```bash
    curl -fsSL https://punktfunk.unom.io/install.sh | sh
    ```

Select the host or client option depending on whether you intend to stream **from** or **to** the device. For most users, the stable release channel is recommended. Restart if prompted to apply controller permissions.

## Connecting to Your Host

Once installed, open the Punktfunk web console at `https://localhost:47992` on the host, or use the address provided by the installer. From another device, replace `localhost` with the host's IP address if the console is configured for network access.

Install the [Punktfunk client](https://docs.punktfunk.unom.io/docs/install-client) on the device you want to stream to, select your host, and approve the pairing request in the web console.

## Steam Gaming Mode: Attach vs. Managed Mode

Punktfunk supports two primary ways of streaming an existing Steam Gaming Mode setup on Bazzite:

### Attach Mode

Attach Mode streams the existing gamescope session without restarting it. When a physical display is connected, the stream mirrors that display at its existing resolution and refresh rate.

Use Attach Mode if you want to switch between playing locally and streaming without interrupting a running game, or if you want to mirror your PC to another device.

### Managed Mode

Managed Mode takes over the Steam Gaming Mode session and starts a headless gamescope session using the client's requested resolution and refresh rate. The original session is restored after streaming ends.

Use Managed Mode for dedicated streaming PCs, headless setups, or when the client has a different resolution or refresh rate than the host's display. This is the default mode on Bazzite systems with Steam Gaming Mode.

!!! note
    Managed Mode restarts the existing Gaming Mode session when taking over, which can interrupt running games. HDR streaming from Gaming Mode requires Punktfunk's patched gamescope build; attaching to a stock gamescope session is limited to SDR.

## Further Configuration

For additional setup instructions, advanced configuration, and troubleshooting, refer to the official Punktfunk documentation:

- [Bazzite Setup Guide](https://docs.punktfunk.unom.io/docs/bazzite)
- [Steam Gaming Mode and Gamescope](https://docs.punktfunk.unom.io/docs/gamescope)
- [Host Configuration](https://docs.punktfunk.unom.io/docs/configuration)
- [Punktfunk Documentation](https://docs.punktfunk.unom.io/)
