export type MessageForCreateDto = { id: string; name: string; email: string; phone: string; body: string };

export type MessageForReadDto = MessageForCreateDto & { createdAt: string; isRead: boolean };
