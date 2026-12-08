export const MOVE = { up: -1, down: 1 } as const

export type MoveDirection = keyof typeof MOVE

export function moved(ids: string[], index: number, direction: MoveDirection): string[] | null {
  const target = index + MOVE[direction]
  if (index < 0 || target < 0 || target >= ids.length) return null
  const next = [...ids]
  const [item] = next.splice(index, 1)
  if (item === undefined) return null
  next.splice(target, 0, item)
  return next
}
