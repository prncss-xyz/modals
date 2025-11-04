import "./App.css";
import { Col } from "./components/layout/Col";
import { type ModalProps, useModal, DialogProvider } from "./components/modals";
import { Overlay } from "./components/overlay";


function Sample({ i, resolve }: ModalProps<{ i: number }, { type: "close" }>) {
  const sample = useModal(Sample);
  return (
    <Overlay>
      <div
        style={{
          width: "500px",
          padding: "10px",
          backgroundColor: "black",
        }}
      >
        <p>{i}</p>
        <button onClick={() => sample({ i: i + 1, resolve: console.log })}>
          {i + 1}
        </button>
        <button onClick={() => resolve({ type: "close" })}>close</button>
      </div>
    </Overlay>
  );
}

function Main() {
  console.log("render");
  const sample = useModal(Sample);
  return (
    <Col>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <button onClick={() => sample({ i: 0, resolve: console.log })}>0</button>
    </Col>
  );
}

function App() {
  return (
    <DialogProvider>
      <Main />
    </DialogProvider>
  );
}

export default App;
