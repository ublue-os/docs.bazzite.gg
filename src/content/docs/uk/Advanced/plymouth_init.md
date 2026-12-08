---
title: Докладний журнал під час завантаження
---

## Призначення

Журнал ініціалізації показує, чи працюють служби, коли пристрій завантажується.

![Plymouth](/img/plymouth.png)

## 1 — Змініть тему initramfs, щоб увімкнути докладний журнал:

```command
sudo plymouth-set-default-theme details
```

Або створіть `/etc/plymouth/plymouthd.conf` вручну

## 2 — Згенеруйте initramfs заново й перезавантажтеся, щоб змінити тему

```command
sudo rpm-ostree initramfs --enable --reboot
```
