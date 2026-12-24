import type { Tool } from '@modelcontextprotocol/sdk/types.js';
import type { ToolTier } from '../config.js';
import type { ScreenConnectCredentials } from '../types.js';

export type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';

/** Generic MCP tool arguments accepted by handlers; handlers pick declared fields. */
export type ToolArgs = Record<string, unknown>;

/** Describes an MCP tool and the handler that executes it in a credential context. */
export interface ToolDef {
  /** Access tier required before the tool is exposed. */
  tier: ToolTier;
  /** Optional strictness for rejecting undeclared tool arguments. */
  strictArgs?: boolean;
  /** The public MCP tool definition. */
  tool: Tool;
  /** Handler receives only declared arguments and the resolved credentials. */
  handler: (args: ToolArgs, creds: ScreenConnectCredentials) => Promise<unknown>;
}
