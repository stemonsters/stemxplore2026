import { ArrowRight } from "lucide-react";

const URL_2027 = "https://stemxplore2027.stemonsters.com/";

export default function Banner2027() {
    return (
        <div className="w-full bg-[#13284b] text-white">
            <div className="w-full lg:max-w-[80vw] mx-auto px-4 py-2 flex items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm">
                <p className="font-medium leading-snug text-center">
                    <span className="font-semibold">STEMXplore 2027 is open</span>
                    <span className="hidden sm:inline opacity-80"> · 20–21 March 2027 · IISc Bengaluru</span>
                </p>
                <a
                    href={URL_2027}
                    className="inline-flex items-center shrink-0 rounded-full bg-[#e8b931] text-[#13284b] font-semibold px-3 py-1 hover:bg-[#f0c94d] transition-colors"
                >
                    Register here
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </a>
            </div>
        </div>
    );
}
