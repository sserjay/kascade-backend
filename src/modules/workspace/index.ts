import Elysia from "elysia";
import { authGuard } from "../../plugins/auth-guard";
import { workspaceService } from "./service";
import { createWorkspaceSchema, updateWorkspaceSchema } from "./schema";

export const workspaceModule = new Elysia({
  prefix: "/workspaces",
  tags: ["Workspaces"],
})
  .use(authGuard)

  // Get all workspaces
  .get(
    "",
    ({ user }) => {
      return workspaceService.getAllWorkspaces(user.id);
    },
    {
      auth: true,
    },
  )

  // Get workspace by ID
  .get(
    "/:id",
    ({ params: { id }, user }) => {
      return workspaceService.getWorkspaceById(id, user.id);
    },
    {
      auth: true,
    },
  )

  // Create workspace
  .post(
    "",
    ({ body, user }) => {
      return workspaceService.create(user.id, body);
    },
    {
      auth: true,
      body: createWorkspaceSchema,
    },
  )

  // Update workspace
  .patch(
    "/:id",
    ({ params: { id }, user, body }) => {
      return workspaceService.update(id, user.id, body);
    },
    {
      auth: true,
      body: updateWorkspaceSchema,
    },
  )

  // Delete workspace
  .delete(
    "/:id",
    ({ params: { id }, user }) => {
      return workspaceService.delete(id, user.id);
    },
    {
      auth: true,
    },
  );
