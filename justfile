# `just --list --unsorted`
[group('default')]
default:
    @just --list --unsorted

ci := env("CI", "")

export PATH := justfile_directory() / "node_modules/.bin" + ":" + env("PATH")

# Install dependencies
[group('setup')]
install:
    pnpm install

# Run dev server
dev *args: install
    pnpm start --port 4000 --host 0.0.0.0 {{ args }}

# `pnpm run serve`
serve: build
    pnpm run serve --port 4000

# Build and serve build/ on miniflare, the way Cloudflare serves it
worker *args: build
    wrangler dev {{ args }}

# Deploy build/ to nathan.motlin.com
deploy: build
    pnpm run deploy

# `pnpm run clear`
clear: install
    pnpm run clear

# Run linter
lint: install
    vp lint {{ if ci != "" { "--format github" } else { "--fix" } }}

# Run formatter
format: install
    pre-commit run just-fmt --all-files
    oxfmt-next-line {{ if ci != "" { "--check" } else { "" } }}

# Run checks (lint + typecheck; formatting is `just format`)
check *args: install
    vp run --cache check {{ if ci != "" { "" } else { "--fix" } }} {{ args }}

# Type-check the project
typecheck: install
    vp run typecheck

# Build the project
build: install
    vp run --cache build

# Apply safe Fallow fixes locally, then reject remaining dead code
fallow: install
    {{ if ci == "" { "vp run fallow" } else { "true" } }}
    vp run fallow:ci

# Run pre-commit hooks on all files (same as CI's pre-commit job)
pre-commit: install
    pre-commit run --all-files

# Run all pre-commit checks
verify: check build fallow pre-commit
    @echo "All pre-commit checks passed!"

# Deprecated alias for `verify`
precommit: verify
