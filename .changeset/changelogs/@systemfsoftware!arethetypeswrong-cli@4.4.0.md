# @systemfsoftware/arethetypeswrong-cli@4.4.0

Supports Node 22.12 or later, Node 24 and Node 26; Node 25 is no longer supported.

The exported `Analysis` error classes (`ManifestUnreadable`, `CompilerFailed`, `LexerUnavailable`, `EntrypointsAllExcluded`) now carry a nominal brand, so a structurally identical plain object no longer satisfies their types. Construct them with `new`. Their fields and runtime behaviour are unchanged.

The CLI's output and exit codes are unchanged. Its internal error and decision classes now carry nominal brands, and the invalid-package-name refusal names its input `target` instead of `name`.
