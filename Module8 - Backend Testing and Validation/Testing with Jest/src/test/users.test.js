const request = require('supertest');

const app = require('../app');

describe("POST /api/users", () => {
    it("should create a user and return 201", async () => {
        const res = await request(app)
            .post("/api/users")
            .send({name: "Parth", email: "parth@example.com"});

        expect(res.statusCode).toBe(201);
        expect(res.body).toEqual({
            message: "User created successfully",
            user: {name: "Parth", email: "parth@example.com"}
        });
    })

    it("should return 400 when name is missing", async () => {
        const res = await request(app)
            .post("/api/users")
            .send({email: "parth@example.com"});

        expect(res.statusCode).toBe(400);
        expect(res.body.message).toBe("Name and email are required");
    })

    it("should return 400 when email is invalid", async () => {
        const res = await request(app)
            .post("/api/users")
            .send({name: "Parth", email: "not-an-email"});

        expect(res.statusCode).toBe(400);
        expect(res.body.message).toBe("Invalid email");
    })

    it("should return 400 when body is empty", async () => {
        const res = await request(app).post("/api/users");

        expect(res.statusCode).toBe(400);
    })
})
