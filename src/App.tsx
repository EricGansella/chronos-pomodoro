import "./styles/theme.css";
import "./styles/global.css";
import { Heading } from "./components/Heading";
import { TimerIcon } from "lucide-react";

export function App() {
  return (
    <div>
      <Heading>
        Ola mundo 1
        <button>
          <TimerIcon />
        </button>
      </Heading>

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo sint
        doloremque necessitatibus inventore eius aperiam. Rerum optio harum
        magnam nulla veniam eveniet perspiciatis! Incidunt alias quae aliquam
        consequatur dicta voluptas.
      </p>
    </div>
  );
}
