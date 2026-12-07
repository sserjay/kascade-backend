import { AppError } from "../../plugins/app-error";
import { getWorkspaceAccess } from "./permissions";
import { workspaceRepository } from "./repository";
import type { CreateWorkspaceInput, UpdateWorkspaceInput } from "./schema";

export const workspaceService = {
  // Create default workspace after signup
  createWorkspaceAfterSignUp: (userId: string) => {
    return workspaceRepository.create(userId, {
      name: "Personal",
      description: null,
    });
  },
  // Get all workspaces
  getAllWorkspaces: (userId: string) => {
    return workspaceRepository.findAllWorkspacesByUserId(userId);
  },

  // Get workspace by ID
  getWorkspaceById: async (workspaceId: string, userId: string) => {
    const { workspace, role } = await getWorkspaceAccess(workspaceId, userId);

    return {
      workspace,
      role,
    };
  },

  // Create workspace
  create: (userId: string, data: CreateWorkspaceInput) => {
    return workspaceRepository.create(userId, data);
  },

  // Update workspace
  update: async (
    workspaceId: string,
    userId: string,
    data: UpdateWorkspaceInput,
  ) => {
    const { role } = await getWorkspaceAccess(workspaceId, userId);

    if (role !== "OWNER") {
      throw AppError.forbidden(
        "You don't have permission to update this workspace",
      );
    }

    const updatedWorkspace = await workspaceRepository.update(
      workspaceId,
      data,
    );

    return updatedWorkspace;
  },

  // Delete workspace
  delete: async (workspaceId: string, userId: string) => {
    const { role } = await getWorkspaceAccess(workspaceId, userId);

    if (role !== "OWNER") {
      throw AppError.forbidden(
        "You don't have permission to delete this workspace",
      );
    }

    await workspaceRepository.delete(workspaceId);

    return {
      message: "Workspace deleted successfully",
    };
  },
};
