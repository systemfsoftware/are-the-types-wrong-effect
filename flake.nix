{
  description = "are-the-types-wrong toolchain — the formatter and runtimes the check chain shells out to";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    comment-checker = {
      url = "github:systemfsoftware/comment-checker";
      inputs.nixpkgs.follows = "nixpkgs";
    };
    pnpm-release-management = {
      url = "github:systemfsoftware/pnpm-release-management";
      inputs.nixpkgs.follows = "nixpkgs";
      inputs.comment-checker.follows = "comment-checker";
      inputs.importPnpmLock.follows = "importPnpmLock";
    };
    # Hashless pnpm store: each lockfile integrity is the fetch hash.
    # fetchPnpmDeps needs a second store-wide hash that Dependabot cannot update.
    importPnpmLock = {
      url = "github:Scrumplex/importPnpmLock.nix";
      inputs.nixpkgs.follows = "nixpkgs";
    };
    # bwrap-sandboxed dprint on Linux, from the org cache. No nixpkgs follows,
    # so the cached build is used rather than rebuilt against this flake's nixpkgs.
    dprint.url = "github:systemfsoftware/dprint";
  };

  outputs = { self, nixpkgs, comment-checker, importPnpmLock, pnpm-release-management, dprint }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" ];
      forEachSystem = fn: nixpkgs.lib.genAttrs systems (system: fn nixpkgs.legacyPackages.${system});
    in
    {
      packages = forEachSystem (pkgs:
        let
          pkgs' = pkgs.extend importPnpmLock.overlays.default;
          cc = comment-checker.packages.${pkgs.system}.comment-checker;
          attw = pkgs'.callPackage ./nix/attw.nix { };
          # `workspace-tarballs` and one `<package>` output per public member.
          # The builder requires `packageManager` to pin exactly this pnpm.
          workspace = pnpm-release-management.lib.mkPnpmWorkspacePackages {
            inherit pkgs;
            src = self;
            pname = "are-the-types-wrong";
            members = [ "@systemfsoftware/arethetypeswrong" "@systemfsoftware/arethetypeswrong-cli" ];
            pnpm = pkgs.pnpm_12;
          };
        in workspace // { inherit attw; comment-checker = cc; });

      devShells = forEachSystem (pkgs: {
        default = pkgs.mkShell {
          packages = [
            dprint.packages.${pkgs.stdenv.hostPlatform.system}.default
            self.packages.${pkgs.stdenv.hostPlatform.system}.comment-checker
            pkgs.nodejs_26
            pkgs.deno
            pkgs.process-compose
            pkgs.pnpm_12
          ];
        };
      });
    };
}
