/**
 * 破棄に伴う isolate の abort か。それ以外（バインディング不正など）は握り潰さない。
 *
 * `agents` を import しない別ファイルに置いているのは単体テストのため
 * （`agents` は `cloudflare:` スキームを掴むので Node の vitest で読めない）。
 *
 * 文言は workerd の版で変わる。wrangler 4.176 からは `destroyed` だけが返り、
 * 旧来の `reset because` / `abort` に当たらず削除が 500 になった（間欠的。
 * レスポンスが abort より先に返れば通る）。`destroyed` は完全一致で見る。
 */
export function isIsolateAbort(cause: unknown): boolean {
  if (!(cause instanceof Error)) return false;
  return /reset because|abort/i.test(cause.message) || cause.message.trim() === "destroyed";
}
