import type { ISdk } from "iii-sdk";
import { KV } from "../state/schema.js";
import { StateKV } from "../state/kv.js";

export function registerStatsFunctions(sdk: ISdk, kv: StateKV): void {
  sdk.registerFunction("mem::system-stats", async () => {
    try {
      const [
        sessions,
        memories,
        procedurals,
        semantics,
        actions,
        sketches,
        crystals,
      ] = await Promise.all([
        kv.list(KV.sessions),
        kv.list(KV.memories),
        kv.list(KV.procedural),
        kv.list(KV.semantic),
        kv.list(KV.actions),
        kv.list(KV.sketches),
        kv.list(KV.crystals),
      ]);

      return {
        success: true,
        stats: {
          sessions: sessions.length,
          memories: memories.length,
          skills: procedurals.length,
          facts: semantics.length,
          actions: actions.length,
          sketches: sketches.length,
          crystals: crystals.length,
        }
      };
    } catch (err) {
      return { success: false, error: String(err) };
    }
  });
}
