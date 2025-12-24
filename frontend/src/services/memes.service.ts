const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Meme {
  _id: string;
  name: string;
  imageUrl: string;
}

export async function getMemes(
  page: number,
  limit: number = 10
): Promise<Meme[]> {
  const res = await fetch(
    `${API_URL}/memes?page=${page}&limit=${limit}`,
    {
      cache: 'no-store',
    }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch memes');
  }

  return res.json();
}

export async function updateMeme(
  id: string,
  name: string
): Promise<Meme> {
  const res = await fetch(`${API_URL}/memes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  });

  if (!res.ok) {
    throw new Error('Failed to update meme');
  }

  return res.json();
}
