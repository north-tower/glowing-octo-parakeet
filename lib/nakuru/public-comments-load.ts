export function shouldLoadPublicComments(opts: {
  visible: boolean;
  liveId: string | null;
  authReady?: boolean;
}): boolean {
  return Boolean(opts.visible && opts.liveId);
}
