const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const scriptbuild = fs.readFileSync(path.join(root, "src/backend/scriptbuild.js"), "utf8");
const chrome = fs.readFileSync(path.join(root, "src/common/chrome.js"), "utf8");

assert(
	/closeTabWithLog/.test(scriptbuild),
	"scriptbuild should use a logged tab cleanup helper so timeout and finally paths are observable"
);

assert(
	/Number\(config\.timeout\)/.test(scriptbuild) && /\* 1e3 \+ 5e3/.test(scriptbuild),
	"openTab should have an independent tab cleanup timeout based on task timeout plus buffer"
);

assert(
	/\[Soulsign\]\[openTab\] cleanup timeout/.test(scriptbuild),
	"openTab should log when the independent cleanup timeout fires"
);

assert(
	/\[Soulsign\]\[withHost\] load timeout/.test(chrome),
	"withHost should log and close helper tabs when the page never reaches complete"
);

console.log("tab cleanup regression checks passed");
