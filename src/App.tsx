import { Col } from "./components/layout/Col";
import { ModalProvider, useModal, type ModalProps } from "./components/modals";
import { Overlay } from "./components/overlay";

function Sample({ i, resolve }: ModalProps<{ i: number }, { type: "close" }>) {
  const modal = useModal();
  return (
    <Overlay>
      {(exit) => (
        <div
          style={{
            width: "500px",
            padding: "10px",
            backgroundColor: "black",
          }}
        >
          <p>{i}</p>
          <button
            onClick={() => modal(Sample, { i: i + 1, onResolve: console.log })}
          >
            {i + 1}
          </button>
          <button onClick={() => exit(() => resolve({ type: "close" }))}>
            close
          </button>
        </div>
      )}
    </Overlay>
  );
}

function Main() {
  console.log("render");
  const modal = useModal();
  return (
    <Col>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <button onClick={() => modal(Sample, { i: 0, onResolve: console.log })}>
        0
      </button>
    </Col>
  );
}

function App() {
  return (
    <ModalProvider>
      <Main />
    </ModalProvider>
  );
}

export default App;
