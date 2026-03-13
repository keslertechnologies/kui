// src/providers/UIProvider.tsx
import React, { createContext, useContext, type ReactNode } from "react";

export type LinkComponent = React.ComponentType<
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>;

interface UIConfig {
  linkComponent: LinkComponent;
  /** Scoping class automatically applied to protect library styles from host-app global resets */
  scopeClass: string;
}

const UIContext = createContext<UIConfig>({
  linkComponent: (props) => <a {...props} />,
  scopeClass: "kui",
});

interface UIProviderProps {
  children: ReactNode;
  config?: Partial<Omit<UIConfig, "scopeClass">> & {
    /** Override the default scoping class (advanced use only) */
    scopeClass?: string;
  };
}

export function UIProvider({ children, config }: UIProviderProps) {
  const value = React.useMemo(
    () => ({
      linkComponent:
        config?.linkComponent ?? ((props: any) => <a {...props} />),
      scopeClass: config?.scopeClass ?? "kui",
    }),
    [config],
  );

  return (
    <UIContext.Provider value={value}>
      {/* ← This wrapper gives us .kui ancestor for higher-specificity utilities */}
      <div className={value.scopeClass}>{children}</div>
    </UIContext.Provider>
  );
}

export const useUIConfig = () => useContext(UIContext);
