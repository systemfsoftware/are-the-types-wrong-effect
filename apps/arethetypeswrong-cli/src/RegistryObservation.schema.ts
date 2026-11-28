import * as Schema from 'effect/Schema'

export class RegistryDocumentRead
  extends Schema.TaggedClass<RegistryDocumentRead, { readonly brand: unique symbol }>()('RegistryDocumentRead', {
    status: Schema.Finite,
    bytes: Schema.Uint8Array,
  })
{}

export class RegistryStatusRead
  extends Schema.TaggedClass<RegistryStatusRead, { readonly brand: unique symbol }>()('RegistryStatusRead', {
    status: Schema.Finite,
  })
{}
