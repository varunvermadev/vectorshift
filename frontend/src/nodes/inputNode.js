// inputNode.js

import { useState } from "react";
import { Handle, Position } from "reactflow";
import { CustomNode } from "./CustomNode";

// export const InputNode = ({ id, data }) => {
//   const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
//   const [inputType, setInputType] = useState(data.inputType || 'Text');

//   const handleNameChange = (e) => {
//     setCurrName(e.target.value);
//   };

//   const handleTypeChange = (e) => {
//     setInputType(e.target.value);
//   };

//   return (
//     <div style={{width: 200, height: 80, border: '1px solid black'}}>
//       <div>
//         <span>Input</span>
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
//           <select value={inputType} onChange={handleTypeChange}>
//             <option value="Text">Text</option>
//             <option value="File">File</option>
//           </select>
//         </label>
//       </div>
//       <Handle
//         type="source"
//         position={Position.Right}
//         id={`${id}-value`}
//       />
//     </div>
//   );
// }

const inputTypeOptions = ["Text", "File", "Image", "JSON", "CSV"];

export const InputNode = ({ id, data }) => {
  const [inputType, setInputType] = useState(data.inputType || "Text");
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_"),
  );

  return (
    <>
      <CustomNode className="flex gap-2 flex-col">
        <CustomNode.Header nodeType="Input" />
        <CustomNode.NodeName
          id={id}
          nodeName={currName}
          setNodeName={setCurrName}
        />
        <CustomNode.NodeSuggestion message={"Give the node a distinct name"} />
        <CustomNode.TypeDropdown
          selectedType={inputType}
          handleSelectedType={(e) => setInputType(e.target.value)}
          options={inputTypeOptions}
        />
        <Handle
          type="source"
          position={Position.Right}
          id={`${id}-value`}
        />
      </CustomNode>
    </>
  );
};
