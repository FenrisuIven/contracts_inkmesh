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

export interface CharacterDto {
    id: string;
    name: string;
    description?: string;
    ownerAuth0Id: string;
    isPublic: boolean;
}

export type CreateCharacterDto = Omit<CharacterDto, 'id' | 'ownerAuth0Id'>;
export interface CreateCharacterPayload {
    ownerAuth0Id: string,
    data: CreateCharacterDto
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
    data: UpdateCharacterDto;
}

export type UpdateCharacterVisibilityDto = Pick<CharacterDto, 'isPublic'>;
export interface UpdateCharacterVisibilityPayload {
    ownerAuth0Id: string;
    characterId: string;
    data: UpdateCharacterVisibilityDto;
}

export interface SerializedFileDto {
    buffer: { type: 'Buffer', data: number[] };
    size: number;
    mimetype: string;
    originalname: string;
}
export interface UploadCharacterImagePayload {
    ownerAuth0Id: string;
    characterId: string;
    file: SerializedFileDto
}

export interface DeleteCharacterImagePayload {
    ownerAuth0Id: string;
    characterId: string;
    imageId: string;
}

export interface GetCharacterImagesPayload {
    ownerAuth0Id: string;
    id: string;
}

export interface GetDownloadCharacterImagePayload {
    auth0Id: string;
    characterId: string;
    imageId: string
}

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