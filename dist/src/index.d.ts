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
export declare const DOCUMENT_MESSAGES: {
    INIT_SESSION: string;
    SYNC: string;
};
export interface ProjectDto {
    id: string;
    name: string;
    description?: string;
    draftId: string;
}
export interface CharacterDto {
    id: string;
    name: string;
    description?: string;
    ownerAuth0Id: string;
    isPublic: boolean;
}
export type CreateCharacterDto = Omit<CharacterDto, 'id' | 'ownerAuth0Id'>;
export interface CreateCharacterPayload {
    ownerAuth0Id: string;
    data: CreateCharacterDto;
}
export interface GetMemberCharactersPayload {
    ownerAuth0Id: string;
}
export interface GetAvailableForProjectPayload {
    ownerAuth0Id: string;
    projectId: string;
}
export interface GetOneCharacterPayload {
    ownerAuth0Id?: string;
    id?: string;
}
export type UpdateCharacterDto = Partial<Omit<CharacterDto, 'id' | 'ownerAuth0Id'>>;
export interface UpdateCharacterPayload {
    ownerAuth0Id: string;
    characterId: string;
    dto: UpdateCharacterDto;
}
export type UpdateCharacterVisibilityDto = Pick<CharacterDto, 'isPublic'>;
export interface UpdateCharacterVisibilityPayload {
    ownerAuth0Id: string;
    characterId: string;
    dto: UpdateCharacterVisibilityDto;
}
export interface SerializedFileDto {
    buffer: {
        type: 'Buffer';
        data: number[];
    };
    size: number;
    mimetype: string;
    originalname: string;
}
export interface UploadCharacterImagePayload {
    ownerAuth0Id: string;
    characterId: string;
    file: SerializedFileDto;
}
export type GetCharacterImagesDto = Required<GetOneCharacterDto>;
export interface CharacterResponseDto {
    id: string;
    name: string;
    description: string | null;
    isPublic: boolean;
    ownerAuth0Id: string;
}
export interface CharacterImageResponseDto {
    id: string;
    url: string;
}
export interface DeleteCharacterImageDto {
    ownerAuth0Id: string;
    characterId: string;
    imageId: string;
}
export interface LinkCharacterDto {
    characterId: string;
}
export declare const CHARACTER_MESSAGES: {
    CREATE: string;
    UPDATE: string;
    UPDATE_VISIBILITY: string;
    GET_ME: string;
    GET_ONE: string;
    GET_AVAILABLE_FOR_PROJECT: string;
    IMAGES_UPLOAD: string;
    IMAGES_DELETE: string;
    IMAGES_GET: string;
    IMAGES_DOWNLOAD: string;
};
export declare const PROJECT_MESSAGES: {
    CREATE: string;
    GET_MY: string;
    GET_ALL: string;
    GET_ONE: string;
    UPDATE: string;
    DELETE: string;
    GET_MEMBERS: string;
    ADD_MEMBER: string;
    GET_CHARACTERS: string;
    LINK_CHARACTER: string;
    UNLINK_CHARACTER: string;
    GET_BY_CHARACTER: string;
};
export declare const DRAFT_EVENTS: {
    JOIN: string;
    LEAVE: string;
    UPDATE: string;
    INITIAL_STATE: string;
};
export declare const DRAFT_MESSAGES: {
    GET_CONTENT: string;
    UPDATE_MEMORY: string;
    RESET: string;
};
export interface DraftUpdatePayload {
    projectId: string;
    delta: any;
    userId: string;
}
export declare const CHAT_EVENTS: {
    JOIN: string;
    MESSAGE: string;
    HISTORY: string;
    ERROR: string;
};
export declare const CHAT_MESSAGES: {
    GET_ACTIVE_ROOM: string;
    SAVE_MESSAGE: string;
    GET_ARCHIVED_ROOMS: string;
    DELETE_ARCHIVED_ROOM: string;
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
//# sourceMappingURL=index.d.ts.map