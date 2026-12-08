const request = require('supertest');

const app = require('../app');

describe("GET /", ()=>{
    it ("should return 200 OK", async() =>{
        const res = await request(app).get("/");

        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual({message: "Hello World!"});
    })

    it("should respond with JSON content type", async () => {
        const res = await request(app).get("/");

        expect(res.headers["content-type"]).toMatch(/application\/json/);
    })

    it("should have a message property that is a string", async () => {
        const res = await request(app).get("/");

        expect(res.body).toHaveProperty("message");
        expect(typeof res.body.message).toBe("string");
    })

    it("should return only the message field", async () => {
        const res = await request(app).get("/");

        expect(Object.keys(res.body)).toEqual(["message"]);
    })

    it("should ignore query parameters", async () => {
        const res = await request(app).get("/?foo=bar");

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({message: "Hello World!"});
    })
})

describe("Other routes", () => {
    it("should return 404 for an unknown route", async () => {
        const res = await request(app).get("/does-not-exist");

        expect(res.statusCode).toBe(404);
    })

    it("should return 404 for POST /", async () => {
        const res = await request(app).post("/");

        expect(res.statusCode).toBe(404);
    })
})
