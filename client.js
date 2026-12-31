window.__ModuleLoader__.load({
  id: 'dsh-plugin-auto-pin-new-sessions',
  factory() {
    return {
      name: 'auto-pin-new-sessions',
      inject: ['sessions', 'workspaces', 'uiWorkspace'],
      apply(ctx) {
        let captured = false
        let disposed = false
        const seen = new Set()
        const drafts = new Set()
        const queued = new Set()
        let queue = Promise.resolve()

        const enqueuePin = (id) => {
          if (queued.has(id)) return
          queued.add(id)
          queue = queue.then(async () => {
            try {
              if (disposed) return
              const ws = ctx.workspaces.list.getSnapshot()
              if (ws.pinnedSessionIds.includes(id) || ws.archivedSessionIds.includes(id)) return
              await ctx.uiWorkspace.pinSession(id)
            } catch (reason) {
              console.warn('[auto-pin-new-sessions] failed to pin', id, reason)
            } finally {
              queued.delete(id)
            }
          })
        }

        const scan = () => {
          if (disposed) return
          const list = ctx.sessions.list.getSnapshot()
          if (list.phase !== 'ready') return
          if (!captured) {
            captured = true
            for (const id of list.ids) {
              seen.add(id)
              const row = list.byId[id]
              if (row && row.blank) drafts.add(id)
            }
            return
          }
          for (const id of list.ids) {
            const row = list.byId[id]
            if (!row) continue
            if (row.origin === 'subagent' || row.origin === 'side') continue
            const isNew = !seen.has(id)
            const startedDraft = drafts.has(id) && !row.blank
            if (!isNew && !startedDraft) continue
            if (row.blank) {
              seen.add(id)
              drafts.add(id)
              continue
            }
            seen.add(id)
            drafts.delete(id)
            enqueuePin(id)
          }
        }

        ctx.effect(() => {
          const stop = ctx.sessions.list.subscribe(scan)
          scan()
          return () => {
            disposed = true
            stop()
          }
        }, 'auto-pin-new-sessions: watch new sessions')
      },
    }
  },
})
