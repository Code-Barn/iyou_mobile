# TODO — iyou_mobile (Tauri Mobile Enclave)

**Orchestrated from:** `omni_social` (central hub)
**Last synced:** 2026-07-13

---

## Layer 2 — Security Hardening

- [ ] **[High] SEC-003 — did_rust path dependency:** Currently uses `path = "../../did_rust"` for `did_rust`. When `did_rust` publishes to crates.io or is vendored as a git submodule, pin the version. Currently safe due to local path, but fragile across environments.
- [ ] **[Medium] SEC-006 — Secure storage surface:** `tauri-plugin-secure-storage` used for mobile keychain. Verify that secrets are not written to logs or filesystem. Review `tauri-plugin-log` config.

## Layer 3 — Development

- [ ] `did_rust` dependency — mobile builds require `did_rust` to compile for `aarch64-linux-android` and `aarch64-apple-ios`. Verify cross-compilation works.
- [ ] Barcode scanner plugin (`tauri-plugin-barcode-scanner`) is conditional on `cfg(any(target_os = "android", target_os = "ios"))`. Confirm desktop builds exclude it cleanly.
- [ ] Deep-link plugin configured for mobile — verify universal link handling works for OIDC callback.
- [ ] Desktop fallback uses `tauri-plugin-single-instance` with deep-link feature — confirm no conflict with mobile deep-link path.
- [ ] **Ecosystem Doc Organization:** Standardize repo layout to match iyou_wun precedent — root: `AGENT.md`, `README.md`; `docs/`: `DEVELOPER_GUIDE.md`, `DESIGN_DOC.md`, `TODO.md`, `ecosystem_shared/`, `archive/`.

---
