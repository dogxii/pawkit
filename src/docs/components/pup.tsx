import * as React from "react";

export const PupFollow = React.createContext<[boolean, (v: boolean) => void]>([false, () => {}]);
