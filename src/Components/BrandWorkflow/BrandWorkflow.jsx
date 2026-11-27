
import { BrandBridge } from "motion-brew/brand-bridge";
import {
  Bot,
  ShieldCheck,
  Code2,
  Workflow,
} from "lucide-react";
import "./BrandWorkflow.css";

const yourBrands = [
  {
    id: "ai",
    name: "AI Automation",
    colors: ["#00C8FF", "#1A6BFF"],
    logo: <Bot size={25} />,
  },
  {
    id: "security",
    name: "Cyber Security",
    colors: ["#1A6BFF", "#00C8FF"],
    logo: <ShieldCheck size={25} />,
  },
  {
    id: "development",
    name: "Web Development",
    colors: ["#00C8FF", "#1A6BFF"],
    logo: <Code2 size={25} />,
  },
  {
    id: "digital",
    name: "Digital Services",
    colors: ["#1A6BFF", "#00C8FF"],
    logo: <Workflow size={25} />,
  },
];

const BrandWorkflow = () => {
  return (
    <section className="w-full flex justify-center items-center">
      <div className="w-full flex justify-center items-center">
        <BrandBridge
          title=""
          description=""
          hub={
            <div className="grid size-[60px] place-items-center rounded-[18px] bg-[#00C8FF]/10">
              <Workflow
                size={30}
                color="#00C8FF"
                strokeWidth={1.8}
              />
            </div>
          }
          particles={55}
          speed={1}
          autoplay={true}
          brands={yourBrands}
          className="quorion-brand-bridge relative overflow-hidden rounded-[28px] text-[#DDEEFF]"
        />
      </div>
    </section>
  );
};

export default BrandWorkflow;
