import * as Schema from 'effect/Schema'

export class FilesystemReadRefused
  extends Schema.TaggedError<FilesystemReadRefused, { readonly brand: unique symbol }>()('FilesystemReadRefused', {
    path: Schema.String,
    cause: Schema.optional(Schema.Unknown),
  })
{}

export class FilesystemTempDirectoryRefused
  extends Schema.TaggedError<FilesystemTempDirectoryRefused, { readonly brand: unique symbol }>()(
    'FilesystemTempDirectoryRefused',
    {
      cause: Schema.optional(Schema.Unknown),
    },
  )
{}
