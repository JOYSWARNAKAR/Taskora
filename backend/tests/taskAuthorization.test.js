const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const express = require("express");
const Task = require("../models/Task");
const User = require("../models/User");
const taskController = require("../controllers/taskController");
const { getOrCreateClerkUser } = require("../middleware/auth");
const { ValidateTask } = require("../middleware/validation");

const response = () => ({
  statusCode: 200,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(data) {
    this.body = data;
    return this;
  },
});

function stub(target, name, implementation, t) {
  const descriptor = Object.getOwnPropertyDescriptor(target, name);
  target[name] = implementation;
  t.after(() => {
    if (descriptor) {
      Object.defineProperty(target, name, descriptor);
    } else {
      delete target[name];
    }
  });
}

test("Clerk identity links to the existing verified-email user", async (t) => {
  const clerkUserId = "user_clerk_123";
  const queries = [];
  const legacyUser = {
    _id: new mongoose.Types.ObjectId(),
    email: "legacy+task@example.com",
    isActive: true,
    save: async function save() {
      return this;
    },
  };
  const clerkProfile = {
    emailAddresses: [
      {
        id: "email_123",
        emailAddress: "Legacy+Task@example.com",
        verification: { status: "verified" },
      },
    ],
    primaryEmailAddressId: "email_123",
    firstName: "Legacy",
    lastName: "User",
    imageUrl: "https://images.example/avatar.png",
  };

  stub(User, "findOne", async (query) => {
    queries.push(query);
    return query.clerkId ? null : legacyUser;
  }, t);
  const fetchClerkUser = async (id) => {
    assert.equal(id, clerkUserId);
    return clerkProfile;
  };

  const user = await getOrCreateClerkUser(clerkUserId, fetchClerkUser);

  assert.equal(user, legacyUser);
  assert.equal(user.clerkId, clerkUserId);
  assert.equal(user.email, "legacy+task@example.com");
  assert.equal(user.name, "Legacy User");
  assert.equal(user.avatar, clerkProfile.imageUrl);
  assert.equal(queries.length, 2);
});

test("Clerk identity synchronization rejects an unverified primary email", async (t) => {
  stub(User, "findOne", async () => null, t);
  const fetchClerkUser = async () => ({
      emailAddresses: [
        {
          id: "email_unverified",
          emailAddress: "new@example.com",
          verification: { status: "unverified" },
        },
      ],
      primaryEmailAddressId: "email_unverified",
    });

  await assert.rejects(
    getOrCreateClerkUser("user_unverified", fetchClerkUser),
    (error) => error.publicStatusCode === 403,
  );
});

test("task creation uses the authenticated owner, not a client user ID", async (t) => {
  const ownerId = new mongoose.Types.ObjectId();
  const attackerId = new mongoose.Types.ObjectId();
  stub(
    Task.prototype,
    "save",
    async function save() {
      return this;
    },
    t,
  );
  const res = response();

  await taskController.createTask(
    {
      body: { title: "My task", user: attackerId },
      user: { _id: ownerId },
    },
    res,
  );

  assert.equal(String(res.body.user), String(ownerId));
});

test("task reads, updates, and deletes are scoped to the authenticated owner", async (t) => {
  const ownerId = new mongoose.Types.ObjectId();
  const otherId = new mongoose.Types.ObjectId();
  const taskId = new mongoose.Types.ObjectId();
  const task = {
    _id: taskId,
    user: ownerId,
    title: "Original",
    save: async function save() {
      return this;
    },
  };
  let observedFilter;

  stub(Task, "find", (filter) => {
    observedFilter = filter;
    return { sort: async () => [task] };
  }, t);
  await taskController.getAllTask(
    { query: {}, user: { _id: ownerId } },
    response(),
  );
  assert.equal(String(observedFilter.user), String(ownerId));

  stub(Task, "findOne", async (filter) => {
    observedFilter = filter;
    return task;
  }, t);
  const updateResponse = response();
  await taskController.updateTask(
    {
      params: { id: String(taskId) },
      body: { title: "Updated", user: otherId },
      user: { _id: ownerId },
    },
    updateResponse,
  );
  assert.equal(String(observedFilter.user), String(ownerId));
  assert.equal(String(task.user), String(ownerId));

  stub(Task, "findOneAndDelete", async (filter) => {
    observedFilter = filter;
    return task;
  }, t);
  await taskController.deleteTask(
    { params: { id: String(taskId) }, user: { _id: ownerId } },
    response(),
  );
  assert.equal(String(observedFilter.user), String(ownerId));
});

test("task stats route is registered before the task ID route", () => {
  const router = require("../routes/tasks");
  const routePaths = router.stack
    .filter((layer) => layer.route)
    .map((layer) => layer.route.path);

  assert.ok(routePaths.indexOf("/stats") < routePaths.indexOf("/:id"));
});

test("task validation accepts a null due date and rejects an empty date string", async (t) => {
  const app = express();
  app.use(express.json());
  app.post("/tasks", ...ValidateTask, (_req, res) => res.sendStatus(204));

  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  }));

  const url = `http://127.0.0.1:${server.address().port}/tasks`;
  const sendTask = (dueDate) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Valid task", dueDate }),
    });

  assert.equal((await sendTask(null)).status, 204);
  assert.equal((await sendTask("")).status, 400);
});
