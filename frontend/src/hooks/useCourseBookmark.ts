import { useState } from 'react';

export function useCourseBookmark(initialBookmarkedIds: string[] = []) {
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set(initialBookmarkedIds));

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const isBookmarked = (id: string) => bookmarkedIds.has(id);

  return {
    bookmarkedIds,
    toggleBookmark,
    isBookmarked,
  };
}
