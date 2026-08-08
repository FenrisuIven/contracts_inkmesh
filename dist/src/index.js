export const DOCUMENT_MESSAGES = {
    INIT_SESSION: 'init-document-session',
    SYNC: 'sync-document',
};
export const CHARACTER_MESSAGES = {
    CREATE: 'characters.create',
    UPDATE: 'characters.update',
    UPDATE_VISIBILITY: 'characters.update-visibility',
    GET_ME: 'characters.get-me',
    GET_ONE: 'characters.get-one',
    GET_AVAILABLE_FOR_PROJECT: 'characters.get-available-for-project',
    IMAGES_UPLOAD: 'characters.images.upload',
    IMAGES_DELETE: 'characters.images.delete',
    IMAGES_GET: 'characters.images.get',
    IMAGES_DOWNLOAD: 'characters.images.download',
};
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
//# sourceMappingURL=index.js.map