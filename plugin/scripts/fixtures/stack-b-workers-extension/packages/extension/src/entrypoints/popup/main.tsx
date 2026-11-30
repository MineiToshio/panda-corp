import { render } from "preact";

function Popup() {
  return (
    <main class="pl-popup">
      <h1>Fixture Panda</h1>
    </main>
  );
}

const root = document.getElementById("app");
if (root) render(<Popup />, root);
