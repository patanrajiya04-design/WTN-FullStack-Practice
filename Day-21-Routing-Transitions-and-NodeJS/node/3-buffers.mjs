// BUFFERS: raw bytes in memory. Files and network data arrive as buffers.
const buf = Buffer.from("Rajiya");
console.log("buffer      :", buf);                   // <Buffer 52 61 6a 69 79 61>
console.log("as text     :", buf.toString());
console.log("length      :", buf.length, "bytes");
console.log("first byte  :", buf[0], "(the code of the letter R)");
console.log("as hex      :", buf.toString("hex"));
console.log("as base64   :", buf.toString("base64"));
const joined = Buffer.concat([Buffer.from("Hello "), Buffer.from("Node")]);
console.log("joined      :", joined.toString());
