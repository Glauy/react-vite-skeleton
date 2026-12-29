import { useCallback, useEffect, useState } from 'react'

export type CardReviewStatus = 'pass' | 'tweak' | 'rewrite'

export interface CardReviewEntry {
  status: CardReviewStatus
  note: string
  updatedAt: string
}

const STORAGE_KEY = 'skeleton-design-card-reviews-v1'

function loadReviews(): Record<string, CardReviewEntry> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

/**
 * 本地持久化设计点审校状态：允许在卡片工坊里逐条标记「合理 / 待调 / 需重写」并记录简短备注，
 * 用于实测提示词质量，避免设计库沦为黑盒。
 */
export function useCardReviews() {
  const [reviews, setReviews] = useState<Record<string, CardReviewEntry>>(loadReviews)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews))
    } catch {
      /* 存储受限时静默降级为会话内存态 */
    }
  }, [reviews])

  const setReview = useCallback((slug: string, status: CardReviewStatus | null, note?: string) => {
    setReviews((previous) => {
      const next = { ...previous }
      if (status === null) {
        delete next[slug]
        return next
      }
      const existing = next[slug]
      next[slug] = {
        status,
        note: note !== undefined ? note : (existing?.note ?? ''),
        updatedAt: new Date().toISOString().slice(0, 10),
      }
      return next
    })
  }, [])

  const updateNote = useCallback((slug: string, note: string) => {
    setReviews((previous) => {
      const existing = previous[slug]
      return {
        ...previous,
        [slug]: {
          status: existing?.status ?? 'tweak',
          note,
          updatedAt: new Date().toISOString().slice(0, 10),
        },
      }
    })
  }, [])

  const resetReviews = useCallback(() => {
    setReviews({})
  }, [])

  return { reviews, setReview, updateNote, resetReviews }
}
