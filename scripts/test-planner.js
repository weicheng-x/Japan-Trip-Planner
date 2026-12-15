// These scenarios intentionally share one planner session. Run them in workflow order.
const path = require("node:path");
const { createDomSandbox } = require("./lib/dom-sandbox");
const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");
const session = { ...createDomSandbox(srcDir), rootDir, srcDir, createDomSandbox };

require("./tests/trip-workflow")(session);
require("./tests/maps-and-wizard")(session);
require("./tests/state-and-domain")(session);
require("./tests/schedule-and-budget")(session);
require("./tests/presets-and-links")(session);
require("./tests/performance-and-rendering")(session);

console.log("ALL_UNIT_AND_AUDIT_TESTS_PASSED");
