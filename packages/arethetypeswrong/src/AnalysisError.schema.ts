import { Schema } from 'effect'

export class ManifestUnreadable
  extends Schema.TaggedError<ManifestUnreadable, { readonly brand: unique symbol }>()('ManifestUnreadable', {
    cause: Schema.optional(Schema.Unknown),
  })
{}

export class CompilerFailed
  extends Schema.TaggedError<CompilerFailed, { readonly brand: unique symbol }>()('CompilerFailed', {
    cause: Schema.optional(Schema.Unknown),
  })
{}

export class LexerUnavailable
  extends Schema.TaggedError<LexerUnavailable, { readonly brand: unique symbol }>()('LexerUnavailable', {
    cause: Schema.optional(Schema.Unknown),
  })
{}

export class EntrypointsAllExcluded
  extends Schema.TaggedError<EntrypointsAllExcluded, { readonly brand: unique symbol }>()('EntrypointsAllExcluded', {
    patterns: Schema.Array(Schema.String),
    entrypoints: Schema.Array(Schema.String),
  })
{}

export type AnalysisError = ManifestUnreadable | CompilerFailed | LexerUnavailable | EntrypointsAllExcluded
