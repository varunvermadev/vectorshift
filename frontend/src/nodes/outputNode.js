// // outputNode.js

import { useState } from "react";
import { CustomNode } from "./CustomNode";
import { Handle, Position } from "reactflow";
import { useStore } from "../store";

// import { useState } from "react";
// import { Handle, Position } from "reactflow";

// export const OutputNode = ({ id, data }) => {
//   const [currName, setCurrName] = useState(
//     data?.outputName || id.replace("customOutput-", "output_"),
//   );
//   const [outputType, setOutputType] = useState(data.outputType || "Text");

//   const handleNameChange = (e) => {
//     setCurrName(e.target.value);
//   };

//   const handleTypeChange = (e) => {
//     setOutputType(e.target.value);
//   };

//   return (
//     <div style={{ width: 200, height: 80, border: "1px solid black" }}>
//       <Handle
//         type="target"
//         position={Position.Left}
//         id={`${id}-value`}
//       />
//       <div>
//         <span>Output</span>
//       </div>
//       <div>
//         <label>
//           Name:
//           <input
//             type="text"
//             value={currName}
//             onChange={handleNameChange}
//           />
//         </label>
//         <label>
//           Type:
//           <select
//             value={outputType}
//             onChange={handleTypeChange}
//           >
//             <option value="Text">Text</option>
//             <option value="File">Image</option>
//           </select>
//         </label>
//       </div>
//     </div>
//   );
// };

const outputTypeOptions = ["Text", "File", "Image", "JSON", "CSV"];

export const OutputNode = ({ id, data }) => {
  const nodes = useStore((state) => state.nodes);
  console.log("All nodes in OutputNode:", nodes);
  const [outputType, setOutputType] = useState(data.outputType || "Text");
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_"),
  );

  const [variableName, setVariableName] = useState("");
  const handleVariableNameChange = (e) => {
    setVariableName(e.target.value);
  };

  return (
    <CustomNode className="flex gap-2 flex-col">
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-value`}
      />
      <CustomNode.Header nodeType="Output" />
      <CustomNode.NodeName
        id={id}
        nodeName={currName}
        setNodeName={setCurrName}
      />
      <CustomNode.TypeDropdown
        selectedType={outputType}
        handleSelectedType={(e) => setOutputType(e.target.value)}
        options={outputTypeOptions}
      />
      <CustomNode.InputTypeText
        label={"Output"}
        value={variableName}
        onChange={handleVariableNameChange}
      />
    </CustomNode>
  );
};
