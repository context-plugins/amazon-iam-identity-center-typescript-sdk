import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamAuthenticationMethod = {
  /** An IAM policy document in JSON. */
  actorPolicy: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamAuthenticationMethodSchema: Schema<IamAuthenticationMethod> =
  s.object<IamAuthenticationMethod>(
    {
      actorPolicy: s.record(s.string(), s.unknown()),
      _keysMap: {
        actorPolicy: "ActorPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
