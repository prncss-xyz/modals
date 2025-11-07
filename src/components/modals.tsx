import { createContext, use, useState, type FC, type ReactNode } from "react";

export type OverlayTemplate = (props: {
  children: (exit: (onExit: () => void) => void) => ReactNode;
}) => ReactNode;

type Cb<T> = (t: T) => void;
type Close = Cb<void>;

type ActiveModal = ((close: Close) => ReactNode) | undefined;

function forbidden() {
  throw new Error("useModal must be used inside ModalProvider");
}

const R = createContext<ActiveModal>(undefined);
const W = createContext<Cb<ActiveModal>>(forbidden);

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

export function createModal(Overlay: OverlayTemplate) {
  return function create<Props extends {}, Result = void>(
    Component: FC<Props & { resolve: (result: Result) => void }>,
  ) {
    return function useModal() {
      const write = use(W);
      return (props: Props & { onResolve: (result: Result) => void }) =>
        write((close) => {
          const { onResolve, ...rest } = props;
          return (
            <Overlay>
              {(exit) => (
                <Component
                  {...(rest as any)}
                  resolve={(result: Result) => {
                    exit(() => {
                      close();
                      onResolve(result);
                    });
                  }}
                />
              )}
            </Overlay>
          );
        });
    };
  };
}
