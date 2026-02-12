import { StopCircleIcon} from "@heroicons/react/24/outline";
import { Save } from "lucide-react";

export default function CustomButtonSave(
    type = "submit",
    loading 
) {
  return (
    <div className="flex justify-center">
      <button
          type={ type }
          disabled={ loading }
          className="w-24 bg-blue-800 text-white flex justify-center items-center
          py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"

        >
          {loading ? <StopCircleIcon className="h-6 w-6 text-white"  /> : 
                     <Save className="h-6 w-6 text-white text-center"/>}
        </button>

    </div>
    
  )
}
