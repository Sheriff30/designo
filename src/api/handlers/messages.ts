import type { MessageForCreateDto, MessageForReadDto } from '@app-types';

// Loaded when a message is sent or read, so looking around the site never downloads Supabase.
const client = async () => (await import('@api/config/SupabaseClient')).supabase;

/** Sending the same id again stores nothing new, so a repeated press is harmless. */
async function send({ id, ...message }: MessageForCreateDto): Promise<void> {
  const { error } = await (await client()).rpc('send_message', { message_id: id, ...message });
  if (error) throw error;
}

async function getIsStaff(): Promise<boolean> {
  const { data, error } = await (await client()).rpc('is_staff');
  if (error) throw error;
  return data;
}

export type ReadChange = { id: string; isRead: boolean };

/** The studio's real inbox. The database refuses anyone who isn't listed in `designo.staff`. */
const live = {
  async getAll(): Promise<MessageForReadDto[]> {
    const { data, error } = await (await client()).from('messages').select().order('created_at', { ascending: false }).range(0, 199);
    if (error) throw error;
    return data.map(({ created_at: createdAt, is_read: isRead, ...message }) => ({ ...message, createdAt, isRead }));
  },
  async setRead({ id, isRead }: ReadChange): Promise<void> {
    const { error } = await (await client()).rpc('set_read', { message_id: id, read: isRead });
    if (error) throw error;
  },
};

const HOUR = 3_600_000;

/** Made-up messages for a visitor to try the inbox on. Nothing here is a real person, and nothing is kept. */
const SAMPLES: [name: string, email: string, phone: string, body: string, hoursAgo: number, isRead: boolean][] = [
  [
    'Omar Farid',
    'omar@example.com',
    '+1 555 010 2233',
    'We are opening three coffee shops this spring and need a name, a logo and a website. Could we talk next week?',
    3,
    false,
  ],
  [
    'Daniel Hart',
    'daniel@example.com',
    '',
    'The Eyecam app is a pleasure to use. We have a delivery app that is not. Do you take on redesigns?',
    27,
    false,
  ],
  [
    'Karim Adel',
    'karim@example.com',
    '+1 555 010 7788',
    'I am writing a book about bridges and looking for someone to design its cover. The text is ready.',
    74,
    true,
  ],
];

const samples = (): MessageForReadDto[] =>
  SAMPLES.map(([name, email, phone, body, hoursAgo, isRead], index) => ({
    id: `demo-${index}`,
    name,
    email,
    phone,
    body,
    isRead,
    createdAt: new Date(Date.now() - hoursAgo * HOUR).toISOString(),
  }));

let kept: MessageForReadDto[] | undefined;

const demo: typeof live = {
  getAll: async () => (kept ??= samples()),
  async setRead({ id, isRead }) {
    kept = (kept ?? samples()).map((message) => (message.id === id ? { ...message, isRead } : message));
  },
};

export const messagesHandler = { send, getIsStaff, live, demo } as const;
export type InboxMode = 'live' | 'demo';
