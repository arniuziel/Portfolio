import UsesGroup from "./UsesGroup";
import { workstationItems } from "./usesData";

export default function Workstation() {
  return (
    <UsesGroup
      id="systems-administration"
      title="Systems administration"
      items={workstationItems}
    />
  );
}
