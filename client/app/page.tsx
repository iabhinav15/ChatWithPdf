import { Separator } from "@/components/ui/separator";
import ChatComponent from "./components/Chat";
import FileUploadComponent from "./components/file-upload";

export default function Home() {
  return (
    <div>
      <div className="min-h-screen grid bg-slate-900 grid-cols-2 w-full gap-4 p-4">
        <div className="h-full w-full flex justify-center items-center">
          <FileUploadComponent />
        </div>
        <div className="w-full">
          <Separator orientation="vertical" />
          <ChatComponent />
        </div>
      </div>
    </div>
  );
}
