import * as Schema from 'effect/Schema'

export class RegistryUnreachable
  extends Schema.TaggedError<RegistryUnreachable, { readonly brand: unique symbol }>()('RegistryUnreachable', {
    url: Schema.String,
    cause: Schema.optional(Schema.Unknown),
  })
{}

export class RegistryPayloadOverBudget
  extends Schema.TaggedError<RegistryPayloadOverBudget, { readonly brand: unique symbol }>()(
    'RegistryPayloadOverBudget',
    {
      url: Schema.String,
      byteLength: Schema.Finite,
      budgetBytes: Schema.Finite,
      kind: Schema.optional(Schema.Literals(['registry-document', 'tarball'])),
    },
  )
{}
