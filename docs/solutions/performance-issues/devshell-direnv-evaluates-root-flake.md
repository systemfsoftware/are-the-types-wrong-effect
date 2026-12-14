---
title: direnv evaluated the root flake and copied the whole tracked tree into the store
date: "2026-12-13"
category: performance-issues
module: devshell
problem_type: performance_issue
component: tooling
symptoms:
  - "Every shell command in the checkout re-ran direnv, and the dev shell was never cached"
  - "Concurrent nix print-dev-env processes waited on one fetcher lock and did not finish, so nix-direnv wrote no cache"
root_cause: config_error
resolution_type: config_change
severity: medium
related_components:
  - .envrc
  - nix/flake.nix
tags:
  - direnv
  - nix-direnv
  - flake
  - devshell
---

# direnv evaluated the root flake and copied the whole tracked tree into the store

## Problem

`.envrc` was a bare `use flake`, which evaluates the root flake as `git+file://<checkout>`. Nix copies every tracked file into the store for that evaluation, so the cost scales with the size of the vendored tree. Under contention, several evaluations queued on one per-repo fetcher lock and none finished, so nix-direnv never wrote its cache and each command started the evaluation again.

## Root cause

The dev shell is defined in the root flake, so direnv must evaluate the root flake, whose source is the whole checkout.

## Fix

The dev shell moves into `nix/flake.nix`, a flake that declares only the inputs the shell uses. `.envrc` now runs `use flake path:./nix`. A `path:` reference copies only that directory, and `watch_file` names the files the shell flake imports so nix-direnv re-evaluates only when one of them changes. The root flake's `devShells` is unchanged, so `nix develop` at the root still works.

## Verification

- `nix eval --raw path:./nix#devShells.x86_64-linux.default.drvPath` evaluates.
- `direnv exec .` loads the shell, and a second call uses the cached dev shell.
