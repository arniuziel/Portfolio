import UsesGroup from "./UsesGroup";
import { developmentToolItems } from "./usesData";

export default function DevelopmentTools() {
  return (
    <UsesGroup
      id="security-networking"
      title="Security and networking"
      items={developmentToolItems}
    />
  );
}
