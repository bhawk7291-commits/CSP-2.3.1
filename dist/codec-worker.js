const runtime = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
let codec;

async function start() {
  const source = fetch("./codec.py").then((response) => {
    if (!response.ok) throw new Error("Could not load codec.py.");
    return response.text();
  });
  const [python, code] = await Promise.all([
    Promise.resolve().then(() => {
      importScripts(runtime + "pyodide.js");
      return loadPyodide({ indexURL: runtime });
    }),
    source,
  ]);
  python.runPython(code);
  codec = {
    encode: python.globals.get("encode"),
    decode: python.globals.get("decode"),
  };
  postMessage({ type: "ready", symbols: python.globals.get("SYMBOLS") });
}

self.addEventListener("message", ({ data: { id, mode, message, keyword } }) => {
  try {
    const value = codec[mode](message, keyword);
    postMessage({ type: "result", id, value });
  } catch (error) {
    const validation = error.message.match(/^ValueError: (.+)$/m);
    postMessage({ type: "result", id, error: validation?.[1] ?? "Could not convert the message." });
  }
});

start().catch(() => postMessage({ type: "unavailable" }));
