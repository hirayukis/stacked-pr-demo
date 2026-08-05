import request from "supertest";
import { app } from "../src/app";

describe("POST /api/chat", () => {
  it("returns a reply for a valid message", async () => {
    const res = await request(app)
      .post("/api/chat")
      .send({ message: "I need headphones" });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("reply");
    expect(typeof res.body.reply).toBe("string");
    expect(res.body.reply.length).toBeGreaterThan(0);
  });

  it("returns 400 when message is missing", async () => {
    const res = await request(app).post("/api/chat").send({});

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("returns 400 when message is empty string", async () => {
    const res = await request(app)
      .post("/api/chat")
      .send({ message: "   " });

    expect(res.status).toBe(400);
  });
});
