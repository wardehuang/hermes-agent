import { atom } from 'nanostores'

import type { SidebarProjectTree } from '@/app/chat/sidebar/projects/workspace-groups'

// The project tree atom lives in this leaf so store/session-states.ts can
// read it (a focused tile's session is often older than the paginated recents
// page, so the tree is the only loaded copy of its row, #76535) without
// pulling store/projects.ts — and through it store/gateway.ts — into every
// suite that partially mocks the gateway. store/projects.ts owns all writes
// and re-exports the atom so existing call sites keep their import path.
export const $projectTree = atom<SidebarProjectTree[]>([])

// Which profile view `$projectTree` was read for (`all` for the cross-profile fan-out, null before the first
// answer). A profile swap leaves the previous view's tree in the atom until the new view's `projects.tree`
// answers, so whatever draws the tree checks this against the view on screen. projects.ts is its only writer.
export const $projectTreeScope = atom<null | string>(null)
