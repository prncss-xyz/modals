import "./App.css";
import { Col } from "./components/layout/Col";
import { ModalProvider } from "./components/modals";
import { createOverlay } from "./components/overlay";

const useSample = createOverlay<{ i: number }, { type: "close" }>(
  ({ i, resolve }) => {
    const sample = useSample();
    return (
      <div
        style={{
          width: "500px",
          padding: "10px",
          backgroundColor: "black",
        }}
      >
        <p>{i}</p>
        <button onClick={() => sample({ i: i + 1, onResolve: console.log })}>
          {i + 1}
        </button>
        <button onClick={() => resolve({ type: "close" })}>close</button>
      </div>
    );
  },
);

function Main() {
  console.log("render");
  const sample = useSample();
  return (
    <Col>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <p>asjdfklsfd jklasd;f kjl;sadf</p>
      <button onClick={() => sample({ i: 0, onResolve: console.log })}>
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
