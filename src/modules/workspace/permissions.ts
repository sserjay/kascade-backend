import { AppError } from "../../plugins/app-error";
import { workspaceRepository } from "./repository";

export const getWorkspaceAccess = async (
  workspaceId: string,
  userId: string,
) => {
  const workspace = await workspaceRepository.findWorkspaceById(workspaceId);

  if (!workspace) {
    throw AppError.notFound("Workspace not found");
  }

  if (workspace.ownerId === userId) {
    return {
      workspace,
      role: "OWNER" as const,
    };
  }

  const member = await workspaceRepository.findWorkspaceMember(
    userId,
    workspaceId,
  );

  if (!member) {
    throw AppError.forbidden("You don't have access to this workspace");
  }

  return {
    workspace,
    role: member.role,
  };
};
