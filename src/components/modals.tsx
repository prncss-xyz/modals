import { createContext, use, useState, type ReactNode } from "react";

type ResolverProps<T> = { resolve: (t: T) => void };

export type ModalProps<Props, Result> = Props & ResolverProps<Result>;

const noop = () => {};

const DialogReadContext = createContext<ReactNode>(undefined);

const DialogWriteContext = createContext<(node: ReactNode) => void>(noop);

export function useModal<Props extends ResolverProps<any>>(
  Component: (props: Props) => ReactNode,
) {
  const setDialog = use(DialogWriteContext);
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
  const dialog = use(DialogReadContext);
  if (!dialog) return dialog;
  return <DialogProvider>{dialog}</DialogProvider>;
}

export function DialogProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<ReactNode>();
  return (
    <>
      <DialogReadContext value={dialog}>
        <Dialog />
        <DialogWriteContext value={setDialog}>{children}</DialogWriteContext>
      </DialogReadContext>
    </>
  );
}
