import { useRef, useCallback } from 'react';

export const useInfiniteScroll = (
  loadMore: () => void,
  hasMore: boolean,
  isLoading: boolean
) => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef(false);

  const lastElementRef = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    if (!node || isLoading || !hasMore) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading && !loadingRef.current && hasMore) {
          loadingRef.current = true;
          loadMore();
          setTimeout(() => {
            loadingRef.current = false;
          }, 1000);
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    );

    observerRef.current.observe(node);
  }, [loadMore, hasMore, isLoading]);

  return lastElementRef;
};