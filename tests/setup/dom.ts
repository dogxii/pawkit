// Runs before every test file (see bunfig.toml): a browser-like DOM for component tests.
import { GlobalRegistrator } from "@happy-dom/global-registrator";

GlobalRegistrator.register({ url: "http://localhost/" });
