import { prisma } from "../../lib/prisma";
import type { CreateWorkspaceInput, UpdateWorkspaceInput } from "./schema";

export const workspaceRepository = {
  findAllWorkspacesByUserId: (userId: string) => {
    return prisma.workspace.findMany({
      where: {
        OR: [
          { ownerId: userId },
          {
            members: {
              some: { userId },
            },
          },
        ],
      },
      orderBy: [
        {
          ownerId: "desc",
        },
        {
          createdAt: "desc",
        },
      ],
    });
  },

  findWorkspaceById: (id: string) => {
    return prisma.workspace.findUnique({
      where: { id },
    });
  },

  findWorkspaceMember: (userId: string, workspaceId: string) => {
    return prisma.workspaceMember.findUnique({
      where: {
        userId_workspaceId: {
          userId,
          workspaceId,
        },
      },
    });
  },

  create: (userId: string, data: CreateWorkspaceInput) => {
    return prisma.workspace.create({
      data: {
        name: data.name,
        description: data.description,
        ownerId: userId,
      },
    });
  },

  update: (id: string, data: UpdateWorkspaceInput) => {
    return prisma.workspace.update({
      where: { id },
      data,
    });
  },

  delete: (id: string) => {
    return prisma.workspace.delete({
      where: { id },
    });
  },
};
