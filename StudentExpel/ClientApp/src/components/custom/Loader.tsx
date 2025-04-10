import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const Loader: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <div className={cn("flex justify-center items-center h-full", className)}>
            <Loader2 className="animate-spin w-6 h-6 text-muted-foreground" />
        </div>
    );
};

export default Loader;
