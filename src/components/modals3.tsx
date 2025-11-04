import { createContext, use, useMemo, useState, type ReactNode } from "react";

type Resolver<T extends { type: any }> = (value: T | { type: "close" }) => void;

export type ModalProps<
  Props,
  Result extends { type: any } = { type: never },
> = Props & {
  resolve: Resolver<Result>;
};

const noop = () => {};

const DialogContext = createContext<[ReactNode, (node: ReactNode) => void]>([
  undefined,
  noop,
]);

export function useModal<Props extends { resolve: Resolver<any> }>(
  Component: (props: Props) => ReactNode,
) {
  const setDialog = useMemo(() => use(DialogContext)[1], []);
  return ({ resolve, ...props }: Props) => {
    setDialog(
      <Component
        {...(props as any)}
        resolve={(value) => {
          setDialog(undefined);
          resolve(value);
        }}
      />,
    );
  };
}

function Dialog() {
  const dialog = useMemo(() => use(DialogContext)[0], []);
  return dialog;
}

export function DialogProvider({ children }: { children: ReactNode }) {
  return (
    <DialogContext value={useState<ReactNode>()}>
      <Dialog />
      {children}
    </DialogContext>
  );
}
