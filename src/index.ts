export interface SyncPayload {
  sessionId: string;
  userId: string;
  startIndex: number;
  endIndex: number;
  content: string;
  changeType: 'update' | 'insert' | 'delete' | 'ping';
  cursorPosition?: number;
  lockedParagraphId?: string;
}

export interface SyncResponse {
  success: boolean;
  message?: string;
  serverContent?: string;
}

export interface SessionInitResponse {
  sessionId: string;
  content: string;
}

export const DOCUMENT_MESSAGES = {
  INIT_SESSION: 'init-document-session',
  SYNC: 'sync-document',
};

// =-----------------------------  PROJECT  --------------------------------=

export interface ProjectDto {
  id: string,
  name: string,
  description?: string,
  draftId: string,
}

// =-----------------------------   USERS   --------------------------------=

export * from './users.contracts.ts'

// =----------------------------- CHARACTER --------------------------------=

export * from './characters.contracts.ts'

// =------------------------------------------------------------------------=

export const PROJECT_MESSAGES = {
  CREATE: 'create-project',
  GET_MY: 'get-my-projects',
  GET_ALL: 'get-projects',
  GET_ONE: 'get-project',
  UPDATE: 'update-project',
  DELETE: 'delete-project',
  GET_MEMBERS: 'get-project-members',
  ADD_MEMBER: 'add-project-member',
  GET_CHARACTERS: 'get-project-characters',
  LINK_CHARACTER: 'link-character',
  UNLINK_CHARACTER: 'unlink-character',
  GET_BY_CHARACTER: 'get-projects-by-character',
};

export const DRAFT_EVENTS = {
  JOIN: 'draft:join',
  LEAVE: 'draft:leave',
  UPDATE: 'draft:update',
  INITIAL_STATE: 'draft:init',
};

export const DRAFT_MESSAGES = {
  GET_CONTENT: 'get-draft-content',
  UPDATE_MEMORY: 'update-draft-memory',
  RESET: 'reset-draft',
};

export interface DraftUpdatePayload {
  projectId: string;
  delta: any;
  userId: string;
}

export const CHAT_EVENTS = {
  JOIN: 'chat:join',
  MESSAGE: 'chat:message',
  HISTORY: 'chat:history',
  ERROR: 'chat:error',
};

export const CHAT_MESSAGES = {
  GET_ACTIVE_ROOM: 'get-active-room',
  SAVE_MESSAGE: 'save-message',
  GET_ARCHIVED_ROOMS: 'get-archived-rooms',
  DELETE_ARCHIVED_ROOM: 'delete-archived-room',
};

export interface MessageDto {
  id: string;
  senderName: string | null;
  content: string;
  sentAt: Date;
  roomId: string;
  senderId: string;
}

export interface ChatRoomDto {
  id: string;
  projectId: string;
  createdAt: Date | null;
  expiresAt: Date | null;
  active: boolean | null;
}

export interface SendMessagePayload {
  projectId: string;
  content: string;
}
