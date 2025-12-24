'use client';

import { useEffect, useState, useRef } from 'react';
import { getMemes, Meme } from '@/services/memes.service';
import MemeCard from '@/components/MemeCard';
import styles from './page.module.css';
import EditMemeModal from '@/components/EditMemeModal';
import { updateMeme } from '@/services/memes.service';

export default function Home() {
  const [memes, setMemes] = useState<Meme[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const [editingMeme, setEditingMeme] = useState<Meme | null>(null);

  // טעינת memes לפי page
  useEffect(() => {
    getMemes(page).then((newMemes) => {
      if (newMemes.length === 0) {
        setHasMore(false);
        return;
      }

      setMemes((prev) => [...prev, ...newMemes]);
    });
  }, [page]);

  // Infinite Scroll עם IntersectionObserver
  useEffect(() => {
    if (!hasMore || !loaderRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      {
        rootMargin: '200px',
      }
    );

    observer.observe(loaderRef.current);

    return () => {
      observer.disconnect();
    };
  }, [hasMore]);

  return (
    <main className={styles.container}>
      <h1>Memes App</h1>

      <div className={styles.grid}>
        {memes.map((meme) => (
          <MemeCard
            key={meme._id}
            name={meme.name}
            imageUrl={meme.imageUrl}
            onEdit={() => setEditingMeme(meme)}
          />
        ))}
      </div>

      {hasMore && <div ref={loaderRef} style={{ height: 40 }} />}

      {editingMeme && (
          <EditMemeModal
            initialName={editingMeme.name}
            onClose={() => setEditingMeme(null)}
            onSave={async (newName) => {
              const updated = await updateMeme(
                editingMeme._id,
                newName
              );

              setMemes((prev) =>
                prev.map((m) =>
                  m._id === updated._id ? updated : m
                )
              );

              setEditingMeme(null);
            }}
          />
        )}

    </main>
  );
}
