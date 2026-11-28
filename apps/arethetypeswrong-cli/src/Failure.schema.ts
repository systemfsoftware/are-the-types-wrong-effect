import * as S from 'effect/Schema'

export class InvalidPackageSpec
  extends S.TaggedError<InvalidPackageSpec, { readonly brand: unique symbol }>()('InvalidPackageSpec', {
    message: S.String,
    recovery: S.String,
  })
{}

export class ConfigInvalid extends S.TaggedError<ConfigInvalid, { readonly brand: unique symbol }>()('ConfigInvalid', {
  message: S.String,
  recovery: S.String,
}) {}

export class RegistryNotFound
  extends S.TaggedError<RegistryNotFound, { readonly brand: unique symbol }>()('RegistryNotFound', {
    message: S.String,
    recovery: S.String,
  })
{}

export class RegistryUnreachable
  extends S.TaggedError<RegistryUnreachable, { readonly brand: unique symbol }>()('RegistryUnreachable', {
    message: S.String,
    recovery: S.String,
  })
{}

export class RegistryBadResponse
  extends S.TaggedError<RegistryBadResponse, { readonly brand: unique symbol }>()('RegistryBadResponse', {
    message: S.String,
    recovery: S.String,
  })
{}

export class PackFailed extends S.TaggedError<PackFailed, { readonly brand: unique symbol }>()('PackFailed', {
  message: S.String,
  recovery: S.String,
}) {}

export class TargetNotPackable
  extends S.TaggedError<TargetNotPackable, { readonly brand: unique symbol }>()('TargetNotPackable', {
    message: S.String,
    recovery: S.String,
  })
{}

export class AnalysisFailed
  extends S.TaggedError<AnalysisFailed, { readonly brand: unique symbol }>()('AnalysisFailed', {
    message: S.String,
    recovery: S.String,
  })
{}

export const AttwFailureSchema = S.Union([
  InvalidPackageSpec,
  ConfigInvalid,
  RegistryNotFound,
  RegistryUnreachable,
  RegistryBadResponse,
  PackFailed,
  TargetNotPackable,
  AnalysisFailed,
])

export type AttwFailure =
  | InvalidPackageSpec
  | ConfigInvalid
  | RegistryNotFound
  | RegistryUnreachable
  | RegistryBadResponse
  | PackFailed
  | TargetNotPackable
  | AnalysisFailed

export const FailureKindSchema = S.Literals([
  'InvalidPackageSpec',
  'ConfigInvalid',
  'RegistryNotFound',
  'RegistryUnreachable',
  'RegistryBadResponse',
  'PackFailed',
  'TargetNotPackable',
  'AnalysisFailed',
])

export const FailureDocumentSchema = S.Struct({
  status: S.Literal('error'),
  kind: FailureKindSchema,
  message: S.String,
  recovery: S.String,
})

export type FailureDocument = S.Schema.Type<typeof FailureDocumentSchema>

export const FailureDocumentJson = S.fromJsonString(FailureDocumentSchema)
