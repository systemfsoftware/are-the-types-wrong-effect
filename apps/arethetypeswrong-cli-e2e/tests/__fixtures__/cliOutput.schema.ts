import { Schema } from 'effect'

export const EnvelopeIdentity = Schema.Struct({
  status: Schema.Literals(['ok', 'untyped']),
  packageName: Schema.String,
  packageVersion: Schema.String,
})

export const FailureDocument = Schema.fromJsonString(
  Schema.Struct({
    status: Schema.Literal('error'),
    kind: Schema.String,
    recovery: Schema.String,
  }),
)

export const JsonDocument = Schema.fromJsonString(Schema.Json)

export class ContainerCommandRefused
  extends Schema.TaggedError<ContainerCommandRefused, { readonly brand: unique symbol }>()(
    'ContainerCommandRefused',
    { cause: Schema.optional(Schema.Unknown) },
  )
{}

export class ContainerStartRefused
  extends Schema.TaggedError<ContainerStartRefused, { readonly brand: unique symbol }>()(
    'ContainerStartRefused',
    { cause: Schema.optional(Schema.Unknown) },
  )
{}

export class ContainerStopRefused extends Schema.TaggedError<ContainerStopRefused, { readonly brand: unique symbol }>()(
  'ContainerStopRefused',
  { cause: Schema.optional(Schema.Unknown) },
) {}

export class CommandExited
  extends Schema.TaggedError<CommandExited, { readonly brand: unique symbol }>()('CommandExited', {
    command: Schema.String,
    exitCode: Schema.Finite,
    output: Schema.String,
  })
{}
