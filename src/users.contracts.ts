export const MEMBER_MESSAGES = {
    CREATE_MEMBER: 'create-member',
    FIND_BY_AUTH0_ID: 'find-by-auth0-id',
    GET_ALL: 'get-all-users',
    GET_MEMBERS: 'get-members',
    GET_MEMBER: 'get-member',
    UPDATE_MEMBER: 'update-member',
    DELETE_MEMBER: 'delete-member',
    ASSIGN_ROLE: 'assign-role',
    REMOVE_ROLE: 'remove-role',
    GET_PROJECT_MEMBERS: 'get-project-members',
    CHECK_PROJECT_ROLE: 'check-project-role',
}

export interface MemberDto {
    id: string,
    username: string,
    auth0_id: string
}

export interface ProjectMemberDto {
    memberId: string | null;
    projectId: string | null;
    role: "MODERATOR" | "OWNER" | "WRITER" | null;
}

export type CreateMemberDto = Omit<MemberDto, 'id'>;
export interface CreateMemberPayload {
    data: CreateMemberDto;
}

export interface FindMemberByAuth0IdPayload {
    auth0Id: string
}

export interface GetMemberPayload {
    id: string
}

export type UpdateMemberDto = Partial<Omit<MemberDto, 'id' | 'auth0_id'>>;
export interface UpdateMemberPayload {
    id: string;
    data: UpdateMemberDto;
}

export interface AssignRolePayload {
    projectId: string;
    memberId: string;
    role: 'OWNER' | 'MODERATOR' | 'WRITER';
}

export interface RemoveRolePayload {
    projectId: string;
    memberId: string
}

export interface GetProjectMembersPayload {
    projectId: string;
}

export interface CheckProjectRolePayload {
    auth0_id: string;
    project_id: string
}