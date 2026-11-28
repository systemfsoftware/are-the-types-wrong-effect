import * as Schema from 'effect/Schema'

export class PackRunnerSpawnRefused
  extends Schema.TaggedError<PackRunnerSpawnRefused, { readonly brand: unique symbol }>()('PackRunnerSpawnRefused', {
    directory: Schema.String,
    cause: Schema.optional(Schema.Unknown),
  })
{}

export class PackRunnerOutputUnreadable
  extends Schema.TaggedError<PackRunnerOutputUnreadable, { readonly brand: unique symbol }>()(
    'PackRunnerOutputUnreadable',
    {
      directory: Schema.String,
      cause: Schema.optional(Schema.Unknown),
    },
  )
{}
