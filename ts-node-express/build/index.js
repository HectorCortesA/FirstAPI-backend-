"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const diarysRouter_1 = __importDefault(require("./routes/diarysRouter"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
const PORT = 3000;
app.get("/ping", (_req, res) => {
    return res.send("pong");
});
app.listen(PORT, () => {
    console.log(`Server running en el puerto ${PORT}`);
});
app.use("/api/diares", diarysRouter_1.default);
//# sourceMappingURL=index.js.map