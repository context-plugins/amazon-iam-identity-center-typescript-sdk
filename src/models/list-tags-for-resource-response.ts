import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsForResourceResponse = {
  /** A set of key-value pairs that are used to manage the resource. */
  tags?: Tag[];
  /**
   * The pagination token for the list API. Initially the value is null. Use the output of previous
   * API calls to make subsequent calls.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceResponseSchema: Schema<ListTagsForResourceResponse> =
  s.object<ListTagsForResourceResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        tags: "Tags",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
