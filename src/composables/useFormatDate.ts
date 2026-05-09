import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

export function formatRelative(iso: string): string {
  return dayjs(iso).fromNow()
}

export function formatAbsolute(iso: string): string {
  return dayjs(iso).format('MMM D, YYYY · h:mm A')
}
