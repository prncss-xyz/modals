import { createContext, use, useState, type FC, type ReactNode } from "react";

export type ModalProps<Props = {}, Result = void> = Props & {
  resolve: (result: Result) => void;
};

export type Modal<Props = {}, Result = void> = (
  props: Props & {
    resolve: (result: Result) => void;
  },
) => ReactNode;

type Replace<O, P extends keyof O, Q extends PropertyKey> = Omit<O, P> &
  Record<Q, O[P]>;

type Cb<T> = (t: T) => void;
type Close = Cb<void>;

type ActiveModal = ((close: Close) => ReactNode) | undefined;

function noop() {
  throw new Error("useModal must be used inside ModalProvider");
}

const R = createContext<ActiveModal>(undefined);
const W = createContext<Cb<ActiveModal>>(noop);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ActiveModal>(undefined);
  const write = (modal: ActiveModal) => setModal(() => modal);
  const close = () => setModal(undefined);
  return (
    <W value={write}>
      {children}
      <R value={modal}>
        {modal === undefined ? undefined : (
          <ModalProvider>{modal(close)}</ModalProvider>
        )}
      </R>
    </W>
  );
}

export function useModal() {
  const write = use(W);
  return <Props extends { onResolve: Cb<unknown> }>(
    Component: FC<Replace<Props, "onResolve", "resolve">>,
    props: Props,
  ) =>
    write((close) => {
      const p: any = props;
      p.resolve = (result: any) => {
        close();
        props.onResolve(result);
      };
      delete p.onResolve;
      return <Component {...p} />;
    });
}
