import TaskManager from "@/component/TaskManager";
import Image from "next/image";
import '../../public/css/style.css'

export default function Home() {
  return (
    <>
      <div className="container">
      <TaskManager/>
      </div>
    </>
  );
}
