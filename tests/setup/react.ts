// Loaded after dom.ts, so Testing Library sees `document`.
import { afterEach } from "bun:test";
import { cleanup } from "@testing-library/react";

// Lets React know updates are wrapped in act() by Testing Library.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => cleanup());
